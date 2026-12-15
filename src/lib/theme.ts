// Script que roda antes da pintura: aplica o tema salvo sem "piscar".
export const themeInitScript = `try{if(localStorage.getItem("theme")==="light")document.documentElement.dataset.theme="light"}catch(e){}`;
