export const CLOUDINARY_IMAGES: readonly string[] = [
  "https://res.cloudinary.com/dwtr8agte/image/upload/v1763486400/4S7A1548_twjzql.jpg",
  "https://res.cloudinary.com/dwtr8agte/image/upload/v1763486348/DSC02085_vslfys.jpg",
  "https://res.cloudinary.com/dwtr8agte/image/upload/v1763486214/PBP_4792_bs6riw.jpg",
  "https://res.cloudinary.com/dwtr8agte/image/upload/v1763486202/DSC01468_ug4zkf.jpg",
  "https://res.cloudinary.com/dwtr8agte/image/upload/v1763486195/DSC_0869_vbdidu.jpg",
  "https://res.cloudinary.com/dwtr8agte/image/upload/v1763486195/RON_11_i175rc.jpg",
  "https://res.cloudinary.com/dwtr8agte/image/upload/v1763486190/_DSC5148_pkiayq.jpg",
  "https://res.cloudinary.com/dwtr8agte/image/upload/v1763486194/PBP_4780_u7r6bk.jpg",
  "https://res.cloudinary.com/dwtr8agte/image/upload/v1763486187/PBP_5729_mwv5l4.jpg",
  "https://res.cloudinary.com/dwtr8agte/image/upload/v1763486183/TWW00111_lg5zfm.jpg",
  "https://res.cloudinary.com/dwtr8agte/image/upload/v1763486181/TWW00100_ydw0dn.jpg",
  "https://res.cloudinary.com/dwtr8agte/image/upload/v1763486177/PBP_4764_bsikmv.jpg",
  "https://res.cloudinary.com/dwtr8agte/image/upload/v1763486176/4S7A1908_swpubw.jpg",
  "https://res.cloudinary.com/dwtr8agte/image/upload/v1763486172/DSC_1325_xyxm2q.jpg",
  "https://res.cloudinary.com/dwtr8agte/image/upload/v1763486171/PBP_5770_z8q9fk.jpg",
  "https://res.cloudinary.com/dwtr8agte/image/upload/v1763486171/DSC06088_cvfede.jpg"
];

export const getImageSequence = (startIndex: number, count: number): string[] => {
  const images: string[] = [];
  for (let i = 0; i < count; i += 1) {
    const index = (startIndex + i) % CLOUDINARY_IMAGES.length;
    images.push(CLOUDINARY_IMAGES[index]);
  }
  return images;
};
