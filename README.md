# DERS · Formulário de pedido de protótipo

Formulário onde o cliente pede o protótipo do site e marca a conversa com a DERS.
Separado do `ders-forms` em 07/12/2026 (lá continuam o formulário de materiais e os protótipos antigos em /p/).

- `index.html`, `app.js`, `styles.css`: o formulário.
- `horario/`: página onde o cliente confirma o horário proposto pelo sistema (`/horario/?t=...`).
- `config.js`: receptor do CRM (Apps Script) e Supabase do Sistema DERS (chave pública).

Site estático, sem build. Na Vercel: importar o repositório, sem mudar nada.
