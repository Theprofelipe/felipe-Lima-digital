"use client";

import { FormEvent, useState } from "react";
import { contactLinks } from "../data/site";

export function ContactCTA({ compact = false }: { compact?: boolean }) {
  const [message, setMessage] = useState("");

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const content = [
      `Nome: ${form.get("name")}`,
      `Empresa: ${form.get("company") || "Não informado"}`,
      `Projeto: ${form.get("project")}`,
    ].join("\n");

    window.location.href = `${contactLinks.email}?subject=Novo projeto&body=${encodeURIComponent(content)}`;
    setMessage("Abrindo seu aplicativo de e-mail…");
  };

  return (
    <section className={`contact-section ${compact ? "is-compact" : ""}`} id="contato">
      <div className="contact-orb" aria-hidden="true" />
      <div className="container contact-grid">
        <div className="contact-copy">
          <span className="eyebrow eyebrow-light"><i /> Seu próximo projeto</span>
          <h2>Vamos tirar sua<br />ideia do papel?</h2>
          <p>Conte sobre o seu projeto e vamos entender juntos qual solução faz sentido para o momento do seu negócio.</p>
          <div className="contact-actions">
            <a className="button button-light" href={contactLinks.whatsapp} data-budget-wizard aria-haspopup="dialog" target="_blank" rel="noopener noreferrer">Solicitar orçamento <span aria-hidden="true">↗</span></a>
            <a className="button button-secondary" href={contactLinks.whatsapp} target="_blank" rel="noopener noreferrer">Falar no WhatsApp <span>↗</span></a>
          </div>
        </div>
        <form className="project-form" onSubmit={submit} action={contactLinks.email} method="get">
          <div className="form-heading"><span>Conte o essencial</span><i>Envie pelo seu e-mail</i></div>
          <label>Como podemos chamar você?<input type="text" name="name" autoComplete="name" required placeholder="Seu nome" /></label>
          <label>Empresa ou projeto <input type="text" name="company" autoComplete="organization" placeholder="Nome do negócio (opcional)" /></label>
          <label>O que você quer construir?<textarea name="project" required rows={3} placeholder="Um site, sistema, automação ou uma ideia diferente…" /></label>
          <button className="button button-light form-submit" type="submit">Preparar e-mail <span aria-hidden="true">↗</span></button>
          <p className="contact-email-note">Ao continuar, abrimos seu aplicativo de e-mail com a mensagem preenchida. <a href={contactLinks.email}>Abrir e-mail diretamente</a>.</p>
          {message && <p className="form-status" role="status">{message}</p>}
        </form>
      </div>
    </section>
  );
}
