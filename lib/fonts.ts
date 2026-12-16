import { IBM_Plex_Mono, Instrument_Sans, Source_Serif_4 } from "next/font/google";

export const sans = Instrument_Sans({ variable: "--font-instrument", subsets: ["latin"] });
export const serif = Source_Serif_4({ variable: "--font-plan-serif", subsets: ["latin"] });
export const mono = IBM_Plex_Mono({ variable: "--font-plan-mono", subsets: ["latin"], weight: "400" });
