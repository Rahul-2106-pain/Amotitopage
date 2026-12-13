// ============================================================
//  CONFIGURACIÓN: aquí cambias todo lo personal sin tocar el resto
// ============================================================
const CONFIG = {
  nombre: "AMOTITO",

  // Texto de la primera pantalla (cámbialo por el tuyo)
  textoPerdon: "Nunca mas me permitas irme, por mas que te lo diga, tu y yo somos para siempre y los para siempre no terminan. Te amo con mi vida, perdoname y vuelve conmigo, te prometo que no volveras a salir herida",

  botonPerdonar: "Perdonar y volver 💛",
  botonNoPerdonar: "No perdonar y no volver 💔",

  // Archivo MP3 (cópialo dentro de la carpeta "musica" con este nombre)
  cancion: "musica/starawar.mp3",

  // Fotos de ustedes (cópialas dentro de la carpeta "fotos" y lista aquí sus nombres)
  fotos: [
    "fotos/foto1.jpeg",
    "fotos/foto2.jpeg",
    "fotos/foto3.jpeg",
    "fotos/foto4.jpeg",
  ],

  // Mensaje que aparece cuando termina la canción
  mensajeFinal: "TE AULLO, AMOR",

  // Si los subtítulos salen muy tarde, pon un número positivo (segundos).
  // Si salen muy pronto, pon uno negativo. Ejemplo: 0.5  o  -0.3
  desfaseLetra: 0,

  // ----------------------------------------------------------
  // LETRA SINCRONIZADA en formato LRC. Una línea por verso:
  //     [minutos:segundos.centésimas] texto del verso
  // Ejemplo de formato (las líneas que empiezan con # se ignoran):
  //     # [00:12.50] texto del primer verso
  //     # [00:16.80] texto del segundo verso
  // Pega aquí tu archivo .lrc completo (sin el #).
  // ----------------------------------------------------------
  letra: `
[00:05.14] Sabes que nunca llegare al punto de querer terminar contigo 
[00:08.80] Sí, voy a quedarme aqui sin importar que tan dificil pueda volverse 
[00:12.64] Voy a proteger lo que es mio, por siempre 
[00:16.13] Tú conoces el papel que te toca a ti 
[00:19.18] No digo que no tengamos problemas
[00:22.61] Sé que ambos podemos ser malhumorados 
[00:26.53] Pero si alguien intenta causar problemas, voy a darlo todo por ti 
[00:31.83] voy a luchar por ti, voy a enloquecer por ti 
[00:33.31] desataria una guerra 
[00:34.15] Desde el dia que nos volvimos uno 
[00:38.28] decidi que estaria contigo hasta el final 
[00:41.80] y si tengo que comenzar una guerra 
[00:46.18] Voy a darlo todo por ti 
[00:47.08] voy a luchar por ti, voy a enloquecer por ti
[00:48.25] voy a desatar una guerra
[00:58.09] Porque el amor conlleva responsabilidad 
[01:01.54] Yo te sostengo y tu me sostienes 
[01:03.11] es asi como lo nuestro siempre ha sido 
[01:05.40] Se siente como ese primer golpe de cafeina por la mañana 
[01:09.25] Cariño, eres mi amuleto 
[01:11.52] Y creo haber madurado pero entonces alguien se te va encima 
[01:16.32] Podria enfurecer y darlo todo si me veo en la obligacion 
[01:19.84] No es que quiera hacerlo, pero sabes que voy a demostrarlo 
[01:23.38] OOO, y si es necesario haria cualquier cosa por ti 
[01:27.14] No digo que no tengamos problemas 
[01:30.98] Sé que ambos podemos ser malhumorados
[01:34.74] Pero si alguien intenta causar problemas
[01:39.04] Voy a darlo todo por ti 
[01:40.19] voy a luchar por ti, voy a enloquecer por ti
[01:41.19] desataria una guerra
[01:42.45] Desde el dia que nos volvimos uno
[01:45.94] decidi que estaria contigo hasta el final
[01:49.91] y si tengo que comenzar una guerra
[01:54.23] Voy a darlo todo por ti
[01:55.26] voy a luchar por ti, voy a enloquecer por ti
[01:56.45] desataria una guerra
[02:02.80] Tu sabes que desataria una guerra
[02:10.50] Tu sabes que desataria una guerra
[02:18.26] Tu sabes que desataria una guerra 
[02:25.68] Tu sabes que desataria una guerra 
[02:28.72] 
`
};
