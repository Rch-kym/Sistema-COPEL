/* Configuração do compartilhamento (Firebase). Enquanto estiver vazio, a Central funciona só neste navegador.
   Preencha conforme o GUIA-COMPARTILHAMENTO.md. Esses valores identificam o projeto e NÃO são senhas;
   quem protege os dados são o login Google e as regras do Firestore (firestore.rules). */
window.COPEL_FIREBASE = {
  apiKey: '',
  authDomain: '',
  projectId: '',
  appId: '',
  /* e-mails que verão e editarão os dados (precisam ser os mesmos das regras do Firestore) */
  allowedEmails: []
};
