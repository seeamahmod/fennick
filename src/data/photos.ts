import isla from "../assets/img/isla.webp";
import islaSmall from "../assets/img/isla-640.webp";
import theo from "../assets/img/theo.webp";
import theoSmall from "../assets/img/theo-640.webp";
import priya from "../assets/img/priya.webp";
import priyaSmall from "../assets/img/priya-640.webp";
import callum from "../assets/img/callum.webp";
import callumSmall from "../assets/img/callum-640.webp";
import mairi from "../assets/img/mairi.webp";
import mairiSmall from "../assets/img/mairi-640.webp";
import kenji from "../assets/img/kenji.webp";
import kenjiSmall from "../assets/img/kenji-640.webp";
import ruth from "../assets/img/ruth.webp";
import ruthSmall from "../assets/img/ruth-640.webp";
import desk from "../assets/img/desk.webp";
import deskSmall from "../assets/img/desk-640.webp";
import ellie from "../assets/img/ellie.webp";
import ellieSmall from "../assets/img/ellie-640.webp";
import graham from "../assets/img/graham.webp";
import grahamSmall from "../assets/img/graham-640.webp";

const portrait = { width: 1024, height: 1536 };
const landscape = { width: 1536, height: 1024 };

export const photos = {
  isla: { full: isla, small: islaSmall, ...portrait },
  theo: { full: theo, small: theoSmall, ...portrait },
  priya: { full: priya, small: priyaSmall, ...portrait },
  callum: { full: callum, small: callumSmall, ...portrait },
  mairi: { full: mairi, small: mairiSmall, ...landscape },
  kenji: { full: kenji, small: kenjiSmall, ...landscape },
  ruth: { full: ruth, small: ruthSmall, ...landscape },
  desk: { full: desk, small: deskSmall, ...landscape },
  ellie: { full: ellie, small: ellieSmall, ...landscape },
  graham: { full: graham, small: grahamSmall, ...landscape },
};

export type PhotoName = keyof typeof photos;
