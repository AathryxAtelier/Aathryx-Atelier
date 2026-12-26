import type { StaticImageData } from "next/image";

import hallSpeaker from "@/assets/photos/wall/hall-speaker.webp";
import stagePyro from "@/assets/photos/wall/stage-pyro.webp";
import crowdLights from "@/assets/photos/wall/crowd-lights.webp";
import amaalCrowd from "@/assets/photos/wall/amaal-crowd.webp";
import blueStage from "@/assets/photos/wall/blue-stage.webp";
import stageDaylight from "@/assets/photos/wall/stage-daylight.webp";
import shradhaStage from "@/assets/photos/wall/shradha-stage.webp";
import laqshaySofa from "@/assets/photos/wall/laqshay-sofa.webp";
import perfume from "@/assets/photos/wall/perfume.webp";
import arpitaRed from "@/assets/photos/wall/arpita-red.webp";
import singerPointing from "@/assets/photos/wall/singer-pointing.webp";
import crowdSinging from "@/assets/photos/wall/crowd-singing.webp";
import djRaisedHand from "@/assets/photos/wall/dj-raised-hand.webp";
import urfiDupatta from "@/assets/photos/wall/urfi-dupatta.webp";
import singerViolet from "@/assets/photos/wall/singer-violet.webp";
import autoRickshaw from "@/assets/photos/wall/auto-rickshaw.webp";
import portraitBlue from "@/assets/photos/wall/portrait-blue.webp";
import award from "@/assets/photos/wall/award.webp";
import singerSequins from "@/assets/photos/wall/singer-sequins.webp";
import lakeside from "@/assets/photos/wall/lakeside.webp";
import couple from "@/assets/photos/wall/couple.webp";
import amaal from "@/assets/photos/featured/amaal.webp";
import kailash from "@/assets/photos/featured/kailash.webp";
import shradha from "@/assets/photos/featured/shradha.webp";
import founderPortrait from "@/assets/photos/featured/founder.webp";
import nipponPortrait from "@/assets/photos/featured/nippon-nitya.webp";
import arpita01 from "@/assets/photos/model/arpita/01.webp";
import arpita02 from "@/assets/photos/model/arpita/02.webp";
import arpita03 from "@/assets/photos/model/arpita/03.webp";
import arpita04 from "@/assets/photos/model/arpita/04.webp";
import arpita05 from "@/assets/photos/model/arpita/05.webp";
import arpita06 from "@/assets/photos/model/arpita/06.webp";
import urfi01 from "@/assets/photos/model/urfi/01.webp";
import urfi02 from "@/assets/photos/model/urfi/02.webp";
import urfi03 from "@/assets/photos/model/urfi/03.webp";
import urfi04 from "@/assets/photos/model/urfi/04.webp";
import urfi05 from "@/assets/photos/model/urfi/05.webp";
import urfi06 from "@/assets/photos/model/urfi/06.webp";
import nikita01 from "@/assets/photos/model/nikita/01.webp";
import nikita02 from "@/assets/photos/model/nikita/02.webp";
import nikita03 from "@/assets/photos/model/nikita/03.webp";
import nikita04 from "@/assets/photos/model/nikita/04.webp";
import nikita05 from "@/assets/photos/model/nikita/05.webp";
import nikita06 from "@/assets/photos/model/nikita/06.webp";
import nikita07 from "@/assets/photos/model/nikita/07.webp";
import nikita08 from "@/assets/photos/model/nikita/08.webp";
import laqshay01 from "@/assets/photos/model/laqshay/01.webp";
import laqshay02 from "@/assets/photos/model/laqshay/02.webp";
import laqshay03 from "@/assets/photos/model/laqshay/03.webp";
import laqshay04 from "@/assets/photos/model/laqshay/04.webp";
import laqshay05 from "@/assets/photos/model/laqshay/05.webp";
import laqshay06 from "@/assets/photos/model/laqshay/06.webp";
import laqshay07 from "@/assets/photos/model/laqshay/07.webp";
import laqshay08 from "@/assets/photos/model/laqshay/08.webp";
import laqshay09 from "@/assets/photos/model/laqshay/09.webp";

export interface Photo {
  src: StaticImageData;
  alt: string;
  title?: string;
  meta?: string;
}

export const portraits = { founder: founderPortrait, nippon: nipponPortrait };

/** Home page: the dark room. */
export const wallPhotos: Photo[] = [
  { src: hallSpeaker, alt: "Speaker in an orange turban addressing a packed hall" },
  { src: stagePyro, alt: "Stage erupting in amber light and smoke above a crowd" },
  { src: crowdLights, alt: "Phone lights scattered across a dark festival crowd" },
  { src: amaalCrowd, alt: "Amaal Mallik singing from inside the crowd" },
  { src: blueStage, alt: "Singer and guitarist under rows of blue beams" },
  { src: stageDaylight, alt: "Performer facing an empty ground during a daylight soundcheck" },
  { src: shradhaStage, alt: "Shradha singing against blue stage lights" },
  { src: laqshaySofa, alt: "Man in a black tuxedo reclining on a tan leather sofa" },
  { src: perfume, alt: "Lilac perfume box lit against a dark backdrop" },
  { src: arpitaRed, alt: "Arpita in a sequinned red gown" },
  { src: singerPointing, alt: "Singer pointing out over a night-time crowd" },
  { src: crowdSinging, alt: "Front row of a crowd singing with hands raised" },
  { src: djRaisedHand, alt: "DJ with one hand raised in golden haze" },
  { src: urfiDupatta, alt: "Urfi Javed smiling with a teal dupatta spread wide" },
  { src: singerViolet, alt: "Singer in a white hoodie under violet light" },
  { src: autoRickshaw, alt: "Woman leaning out of a parked auto-rickshaw" },
  { src: portraitBlue, alt: "Woman in a blue dress looking back over her shoulder" },
  { src: award, alt: "Three men holding a framed award" },
  { src: singerSequins, alt: "Singer in a sequinned jacket with one arm raised" },
  { src: lakeside, alt: "Woman with her face turned to the sky beside a lake" },
  { src: couple, alt: "Couple embracing in low evening sun" },
];

export const modelCollections: {
  id: string;
  name: string;
  photos: Photo[];
}[] = [
  {
    id: "arpita",
    name: "Arpita",
    photos: [
      {
        src: arpita01,
        title: "Arpita",
        meta: "Editorial · Portrait",
        alt: "Arpita on a runway holding out a flowing red gown",
      },
      {
        src: arpita02,
        title: "Arpita",
        meta: "Editorial · Portrait",
        alt: "Arpita mid-turn on the runway, red gown sweeping behind",
      },
      {
        src: arpita03,
        title: "Arpita",
        meta: "Editorial · Portrait",
        alt: "Arpita with both arms raised against blue stage light",
      },
      {
        src: arpita04,
        title: "Arpita",
        meta: "Editorial · Portrait",
        alt: "Arpita posed in a red gown against a deep blue backdrop",
      },
      {
        src: arpita05,
        title: "Arpita",
        meta: "Editorial · Portrait",
        alt: "Close portrait of Arpita looking down, ruby pendant at her neck",
      },
      {
        src: arpita06,
        title: "Arpita",
        meta: "Editorial · Portrait",
        alt: "Close portrait of Arpita facing the camera, hands folded",
      },
    ],
  },
  {
    id: "urfi",
    name: "Urfi Javed",
    photos: [
      {
        src: urfi01,
        title: "Urfi Javed",
        meta: "Editorial · Study",
        alt: "Urfi Javed in a chevron kurta holding out her dupatta",
      },
      {
        src: urfi02,
        title: "Urfi Javed",
        meta: "Editorial · Study",
        alt: "Urfi Javed standing full length against a cream wall",
      },
      {
        src: urfi03,
        title: "Urfi Javed",
        meta: "Editorial · Study",
        alt: "Urfi Javed facing the camera with a teal dupatta on one shoulder",
      },
      {
        src: urfi04,
        title: "Urfi Javed",
        meta: "Editorial · Study",
        alt: "Urfi Javed with one hand on her hip",
      },
      {
        src: urfi05,
        title: "Urfi Javed",
        meta: "Editorial · Study",
        alt: "Urfi Javed in soft light, one arm across her waist",
      },
      {
        src: urfi06,
        title: "Urfi Javed",
        meta: "Editorial · Study",
        alt: "Urfi Javed smiling with a teal dupatta spread wide",
      },
    ],
  },
  {
    id: "nikita",
    name: "Nikita Yadav",
    photos: [
      {
        src: nikita01,
        title: "Nikita Yadav",
        meta: "Editorial · Portrait",
        alt: "Nikita Yadav on a market street, hand to her chin",
      },
      {
        src: nikita02,
        title: "Nikita Yadav",
        meta: "Editorial · Portrait",
        alt: "Nikita Yadav browsing jewellery at a street stall",
      },
      {
        src: nikita03,
        title: "Nikita Yadav",
        meta: "Editorial · Portrait",
        alt: "Nikita Yadav sitting among woven baskets with a painted fan",
      },
      {
        src: nikita04,
        title: "Nikita Yadav",
        meta: "Editorial · Portrait",
        alt: "Nikita Yadav leaning over baskets by a painted wall",
      },
      {
        src: nikita05,
        title: "Nikita Yadav",
        meta: "Editorial · Portrait",
        alt: "Nikita Yadav resting on the wheel of an auto-rickshaw",
      },
      {
        src: nikita06,
        title: "Nikita Yadav",
        meta: "Editorial · Portrait",
        alt: "Nikita Yadav leaning out of a parked auto-rickshaw",
      },
      {
        src: nikita07,
        title: "Nikita Yadav",
        meta: "Editorial · Portrait",
        alt: "Nikita Yadav bending toward pink flowers",
      },
      {
        src: nikita08,
        title: "Nikita Yadav",
        meta: "Editorial · Portrait",
        alt: "Nikita Yadav looking up, hands behind her neck",
      },
    ],
  },
  {
    id: "laqshay",
    name: "Laqshay Kapoor",
    photos: [
      {
        src: laqshay01,
        title: "Laqshay Kapoor",
        meta: "Editorial · Campaign",
        alt: "Laqshay Kapoor reflected in a round wooden mirror",
      },
      {
        src: laqshay02,
        title: "Laqshay Kapoor",
        meta: "Editorial · Campaign",
        alt: "Laqshay Kapoor seated in a carved chair, framed by the foreground",
      },
      {
        src: laqshay03,
        title: "Laqshay Kapoor",
        meta: "Editorial · Campaign",
        alt: "Laqshay Kapoor on a tan sofa, gloved hand at his temple",
      },
      {
        src: laqshay04,
        title: "Laqshay Kapoor",
        meta: "Editorial · Campaign",
        alt: "Laqshay Kapoor reclining on a tan leather sofa",
      },
      {
        src: laqshay05,
        title: "Laqshay Kapoor",
        meta: "Editorial · Campaign",
        alt: "Laqshay Kapoor stretched across a sofa in a black tuxedo",
      },
      {
        src: laqshay06,
        title: "Laqshay Kapoor",
        meta: "Editorial · Campaign",
        alt: "Laqshay Kapoor on a sofa in black and white",
      },
      {
        src: laqshay07,
        title: "Laqshay Kapoor",
        meta: "Editorial · Campaign",
        alt: "Laqshay Kapoor stepping out of a white car",
      },
      {
        src: laqshay08,
        title: "Laqshay Kapoor",
        meta: "Editorial · Campaign",
        alt: "Laqshay Kapoor seated in an open car doorway",
      },
      {
        src: laqshay09,
        title: "Laqshay Kapoor",
        meta: "Editorial · Campaign",
        alt: "Laqshay Kapoor standing in a warmly lit corridor",
      },
    ],
  },
];

/** Concert page. */
export const concertPhotos: Photo[] = [
  { src: blueStage, alt: "Singer and guitarist under rows of blue beams" },
  { src: singerViolet, alt: "Singer in a white hoodie under violet light" },
  { src: shradha, alt: "Shradha singing on stage beneath blue spotlights" },
  { src: djRaisedHand, alt: "DJ with one hand raised in golden haze" },
  { src: stagePyro, alt: "Stage erupting in amber light and smoke above a crowd" },
  { src: singerSequins, alt: "Singer in a sequinned jacket with one arm raised" },
  { src: singerPointing, alt: "Singer pointing out over a night-time crowd" },
  { src: amaal, alt: "Amaal Mallik singing into a microphone from inside the crowd" },
  { src: crowdSinging, alt: "Front row of a crowd singing with hands raised" },
  { src: kailash, alt: "Kailash Kher performing on stage with his arms outstretched" },
];

/** Moments page: what happens around the shoot. */
export const momentPhotos: Photo[] = [
  { src: couple, alt: "Couple embracing in low evening sun" },
  { src: autoRickshaw, alt: "Woman leaning out of a parked auto-rickshaw" },
  { src: crowdLights, alt: "Phone lights scattered across a dark festival crowd" },
  { src: lakeside, alt: "Woman with her face turned to the sky beside a lake" },
  { src: stageDaylight, alt: "Performer facing an empty ground during a daylight soundcheck" },
  { src: portraitBlue, alt: "Woman in a blue dress looking back over her shoulder" },
  { src: award, alt: "Three men holding a framed award" },
  { src: hallSpeaker, alt: "Speaker in an orange turban addressing a packed hall" },
  { src: perfume, alt: "Lilac perfume box lit against a dark backdrop" },
];
