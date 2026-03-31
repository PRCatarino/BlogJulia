/**
 * Deriva href a partir do nome do arquivo em `blusas-feminas/`.
 * Ex.: `httpsmeli.la157EFsj.png` → `https://meli.la/157EFsj`
 */
export function hrefFromBlusaPhotoFileName(fileName: string): string {
  const stem = fileName.replace(/\.[^.]+$/i, "");
  const meli = /^httpsmeli\.la(.+)$/i.exec(stem);
  if (meli?.[1]) return `https://meli.la/${meli[1]}`;
  return "#";
}
