import type { ReactNode, SVGProps } from "react";

const stroke: Record<string, ReactNode> = {
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  out: <path d="M7 17 17 7M8 7h9v9" />,
  left: <path d="m15 18-6-6 6-6" />,
  right: <path d="m9 18 6-6-6-6" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  download: <path d="M12 4v11m0 0 4.5-4.5M12 15l-4.5-4.5M5 20h14" />,
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="3" />
      <path d="m4 7 8 6 8-6" />
    </>
  ),
  copy: (
    <>
      <rect x="8" y="8" width="12" height="12" rx="3" />
      <path d="M16 8V6.5A2.5 2.5 0 0 0 13.500 4h-7A2.500 2.500 0 0 0 4 6.500v7A2.500 2.500 0 0 0 6.500 16H8" />
    </>
  ),
  check: <path d="m5 12.5 4.500 4.500L19 7.500" />,
  inspect: (
    <>
      <path d="M20 11V6.500A2.500 2.500 0 0 0 17.500 4h-11A2.500 2.500 0 0 0 4 6.500v11A2.500 2.500 0 0 0 6.500 20H11" />
      <path d="m13 13 8 3-3.500 1.500L16 21z" />
    </>
  ),
  send: <path d="M4 12 20 4l-4 16-4-6z" />,
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c3 3.500 3 14.500 0 18M12 3c-3 3.500-3 14.500 0 18" />
    </>
  ),
  shield: <path d="M12 3 4.500 6v5.500c0 4.500 3.100 8 7.500 9.500 4.400-1.500 7.500-5 7.500-9.500V6z" />,
  code: <path d="m8 8-4 4 4 4m8-8 4 4-4 4" />,
  layers: <path d="m12 3 9 5-9 5-9-5zm-9 9 9 5 9-5M3 16l9 5 9-5" />,
  db: (
    <>
      <ellipse cx="12" cy="6" rx="7.500" ry="3" />
      <path d="M4.500 6v12c0 1.700 3.400 3 7.500 3s7.500-1.300 7.500-3V6M4.500 12c0 1.700 3.400 3 7.500 3s7.500-1.300 7.500-3" />
    </>
  ),
  gift: (
    <>
      <path d="M4 11h16v9H4zM3 7h18v4H3zM12 7v13" />
      <path d="M12 7C9 7 7 6 7 4.500S9.500 2.500 12 7c2.500-4.500 5-4 5-2.500S15 7 12 7" />
    </>
  ),
};

const fill: Record<string, ReactNode> = {
  play: <path d="M7 4.500v15l13-7.500z" />,
  pause: <path d="M7 5h3.500v14H7zm6.500 0H17v14h-3.500z" />,
  github: (
    <path d="M12 2C6.480 2 2 6.580 2 12.250c0 4.520 2.870 8.360 6.840 9.710.500.100.680-.220.680-.500v-1.700c-2.780.620-3.370-1.370-3.370-1.370-.450-1.180-1.110-1.500-1.110-1.500-.910-.640.070-.620.070-.620 1 .070 1.530 1.060 1.530 1.060.890 1.560 2.340 1.110 2.910.850.090-.660.350-1.110.640-1.370-2.220-.260-4.560-1.140-4.560-5.070 0-1.120.390-2.030 1.030-2.750-.100-.260-.450-1.300.100-2.710 0 0 .840-.280 2.750 1.050a9.300 9.300 0 0 1 5 0c1.910-1.330 2.750-1.050 2.750-1.050.550 1.410.200 2.450.100 2.710.640.720 1.030 1.630 1.030 2.750 0 3.940-2.340 4.810-4.570 5.060.360.320.680.940.680 1.900v2.810c0 .270.180.600.690.500A10.120 10.120 0 0 0 22 12.250C22 6.580 17.520 2 12 2Z" />
  ),
  linkedin: (
    <path d="M4.980 3.500a2.500 2.500 0 1 1 0 5 2.500 2.500 0 0 1 0-5ZM3 10h4v11H3zm6.500 0h3.800v1.600h.100c.500-.950 1.800-1.950 3.700-1.950 4 0 4.700 2.550 4.700 5.900V21h-4v-4.850c0-1.160 0-2.650-1.650-2.650s-1.900 1.260-1.900 2.560V21h-4z" />
  ),
};

export type IconName = keyof typeof stroke | keyof typeof fill;

export function Icon({ name, className = "size-4", ...rest }: { name: IconName } & SVGProps<SVGSVGElement>) {
  const solid = name in fill;
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill={solid ? "currentColor" : "none"}
      stroke={solid ? "none" : "currentColor"}
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...rest}
    >
      {solid ? fill[name] : stroke[name]}
    </svg>
  );
}
