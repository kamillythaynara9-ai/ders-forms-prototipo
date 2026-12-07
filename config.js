// Endereço do receptor (Google Apps Script) que grava as respostas no CRM.
// Enquanto estiver vazio, o formulário funciona em modo de teste e não envia nada.
// supabaseUrl e supabaseAnonKey ligam o formulário ao Sistema DERS (pedidos + agenda de conversas).
window.DERS_CONFIG = {
  endpoint: 'https://script.google.com/macros/s/AKfycbyNytXX7K8l1lva4XQ5p1wL_RqDKLKwOSyJr33Y1pa_KcBnf_viV0_-_Ns2tbOzMNJHDQ/exec',
  supabaseUrl: 'https://shgvmnslmnekmgozfjtc.supabase.co',
  supabaseAnonKey: 'sb_publishable_LH0JvrC3pToxvJ-wnpLm4Q_Bvu4FDVK'
};
