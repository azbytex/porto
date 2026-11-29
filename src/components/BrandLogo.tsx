interface BrandLogoProps {
  size?: number;
  monochrome?: boolean;
}

/**
 * Logo AMV — Sisi Kanan Dinamis & Aksen Mint/Emerald,
 * otomatis menyesuaikan permukaan terang maupun gelap via currentColor.
 */
export function BrandLogo({ size = 32, monochrome = false }: BrandLogoProps) {
  return (
    <svg
      width={size}
      height={Math.round(size * 0.84)}
      viewBox="0 0 100 84"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="brand-amv-svg"
    >
      {/* Bentuk utama monogram AMV dengan celah lengkung dinamis */}
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M42.5 8C46.2 8 49.4 10.1 51.2 13.4L56.4 23.2L63.8 12.1C65.7 9.4 68.8 8 72.1 8H82C86.4 8 90 11.6 90 16V68C90 72.4 86.4 76 82 76H70.5C66.6 76 63.4 72.8 63.4 68.9V41.5L54.2 58.6C52.6 61.6 49.5 63.4 46.1 63.4C42.9 63.4 40 61.7 38.3 58.9L35.4 54.1L27.9 69.3C26.2 73.4 22.2 76 17.8 76H12.2C7.4 76 4.2 70.9 6.4 66.6L32.8 14.3C34.7 10.4 38.4 8 42.5 8ZM27.5 40.5C25.6 40.5 24 42.1 24 44C24 45.9 25.6 47.5 27.5 47.5H36.8C39.2 47.5 41.3 49.1 42.1 51.4C43.2 54.5 46.1 56.2 48.6 55.1C52.4 53.5 53.6 47.6 51.5 41.8C49.7 36.7 48.8 31.2 51.2 26.2C52.2 24.1 53.8 22.3 55.7 21C51.4 21.4 47.2 24.2 44.6 29.4C42.9 32.8 42.5 36.8 40.2 38.9C38.8 40.1 37 40.5 34.8 40.5H27.5Z"
        fill="currentColor"
      />
      {/* Aksen sisi kanan melengkung */}
      {!monochrome && (
        <path
          d="M90 25.5C82.4 30.8 76.2 39.2 73.1 49.4C70.9 56.7 70.3 66.2 70.3 76H82C86.4 76 90 72.4 90 68V25.5Z"
          fill="var(--brand-accent, #10C48D)"
        />
      )}
    </svg>
  );
}

