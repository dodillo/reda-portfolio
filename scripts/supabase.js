const SUPABASE_TABLE = "contact_requests";

async function loadSupabase() {
  const url = window.SUPABASE_URL;
  const key = window.SUPABASE_ANON_KEY;

  if (!url || !key) {
    return null;
  }

  try {
    const { createClient } = await import("https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm");
    return createClient(url, key);
  } catch (error) {
    console.error("Impossible de charger Supabase :", error);
    return null;
  }
}

function serializeForm(form) {
  const formData = new FormData(form);
  return {
    full_name: formData.get("full_name"),
    email: formData.get("email"),
    organization: formData.get("organization") || "",
    project_type: formData.get("project_type"),
    message: formData.get("message"),
    wants_dashboard: formData.get("wants_dashboard") ? true : false,
    wants_automation: formData.get("wants_automation") ? true : false,
    submitted_at: new Date().toISOString()
  };
}

export async function setupContactForm(form) {
  if (!form) {
    return;
  }

  const statusEl = form.querySelector(".contact-form__status");
  if (!statusEl) {
    return;
  }
  let supabaseClient = await loadSupabase();

  if (!supabaseClient) {
    statusEl.textContent =
      "Activez Supabase en définissant SUPABASE_URL et SUPABASE_ANON_KEY (voir scripts/supabase.js).";
    statusEl.dataset.state = "warning";
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const data = serializeForm(form);

    form.classList.add("is-submitting");
    statusEl.textContent = "Envoi en cours...";
    statusEl.dataset.state = "pending";

    try {
      if (!supabaseClient) {
        console.warn("Supabase non configuré. Données du formulaire :", data);
        await new Promise((resolve) => setTimeout(resolve, 600));
        statusEl.textContent =
          "Message prêt ! Configurez Supabase pour enregistrer les demandes automatiquement.";
        statusEl.dataset.state = "warning";
        form.classList.remove("is-submitting");
        return;
      }

      const { error } = await supabaseClient.from(SUPABASE_TABLE).insert(data);

      if (error) {
        throw error;
      }

      form.reset();
      statusEl.textContent = "Merci ! Votre demande est enregistrée. Je vous réponds sous 48h.";
      statusEl.dataset.state = "success";
    } catch (error) {
      console.error("Erreur d’enregistrement Supabase :", error);
      statusEl.textContent =
        "Oups, un imprévu est survenu. Envoyez-moi un email direct à elmaaroufireda@ump.ac.ma.";
      statusEl.dataset.state = "error";
    } finally {
      form.classList.remove("is-submitting");
    }
  });

  window.addEventListener("supabase:refresh", async () => {
    supabaseClient = await loadSupabase();
    if (supabaseClient) {
      statusEl.textContent = "Supabase connecté. Prêt à recevoir vos messages.";
      statusEl.dataset.state = "success";
    }
  });
}
