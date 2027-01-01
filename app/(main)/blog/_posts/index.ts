import type { ComponentType } from "react";
import type { FaqItem } from "../_components/prose";
import { defaultAuthorKey, type AuthorKey } from "@/lib/site";
import type { IndustrySlug } from "@/lib/marketing/industries";
import { isRetiredBlogPost } from "@/lib/marketing/retired-posts";

import CanAiReplaceReceptionist, {
  meta as canAiReplaceReceptionistMeta,
} from "./can-an-ai-receptionist-replace-a-human-receptionist";
import HowToChooseAiReceptionist, {
  meta as howToChooseAiReceptionistMeta,
} from "./how-to-choose-an-ai-receptionist";
import RealEstateAnsweringService, {
  meta as realEstateAnsweringServiceMeta,
} from "./real-estate-answering-service";
import AiReceptionistPricing, {
  meta as aiReceptionistPricingMeta,
} from "./ai-receptionist-pricing";
import DoAiVoicesSoundHuman, {
  meta as doAiVoicesSoundHumanMeta,
} from "./do-ai-voices-sound-human-on-the-phone";
import HvacAnsweringService, {
  meta as hvacAnsweringServiceMeta,
} from "./hvac-answering-service";
import DentalAnsweringService, {
  meta as dentalAnsweringServiceMeta,
} from "./dental-answering-service";
import LawFirmAnsweringService, {
  meta as lawFirmAnsweringServiceMeta,
} from "./law-firm-answering-service";
import AiReceptionistPrompts, {
  meta as aiReceptionistPromptsMeta,
} from "./ai-receptionist-prompts";
import AiReceptionistForHomeServices, {
  meta as aiReceptionistForHomeServicesMeta,
} from "./ai-receptionist-for-home-services";
import AiVsVirtualVsAnsweringService, {
  meta as aiVsVirtualVsAnsweringServiceMeta,
} from "./ai-receptionist-vs-virtual-receptionist-vs-answering-service";
import CostOfAMissedCall, {
  meta as costOfAMissedCallMeta,
} from "./cost-of-a-missed-call";
import AfterHoursAnsweringService, {
  meta as afterHoursAnsweringServiceMeta,
} from "./after-hours-answering-service";
import BilingualAiReceptionist, {
  meta as bilingualAiReceptionistMeta,
} from "./bilingual-ai-receptionist";
import TwentyFourSevenAiReceptionist, {
  meta as twentyFourSevenAiReceptionistMeta,
} from "./24-7-ai-receptionist";
import HowToReplaceFrontDeskReceptionist, {
  meta as howToReplaceFrontDeskReceptionistMeta,
} from "./how-to-replace-front-desk-receptionist-with-ai";
import MedicalAnsweringService, {
  meta as medicalAnsweringServiceMeta,
} from "./medical-answering-service";
import BestAiReceptionist, {
  meta as bestAiReceptionistMeta,
} from "./best-ai-receptionist";
import AiReceptionistForItCompanies, {
  meta as aiReceptionistForItCompaniesMeta,
} from "./ai-receptionist-for-it-companies";
import AiReceptionistAppointmentBooking, {
  meta as aiReceptionistAppointmentBookingMeta,
} from "./ai-receptionist-appointment-booking";
import AnsweringServiceForSmallBusiness, {
  meta as answeringServiceForSmallBusinessMeta,
} from "./answering-service-for-small-business";
import AnsweringServiceCost, {
  meta as answeringServiceCostMeta,
} from "./answering-service-cost";
import VirtualReceptionistPricing, {
  meta as virtualReceptionistPricingMeta,
} from "./virtual-receptionist-pricing";
import PropertyManagementAnsweringService, {
  meta as propertyManagementAnsweringServiceMeta,
} from "./property-management-answering-service";
import TwentyFourHourAnsweringService, {
  meta as twentyFourHourAnsweringServiceMeta,
} from "./24-hour-answering-service";
import PlumbingAnsweringService, {
  meta as plumbingAnsweringServiceMeta,
} from "./plumbing-answering-service";
import TelephoneAnsweringService, {
  meta as telephoneAnsweringServiceMeta,
} from "./telephone-answering-service";
import RoofingAnsweringService, {
  meta as roofingAnsweringServiceMeta,
} from "./roofing-answering-service";
import ContractorAnsweringService, {
  meta as contractorAnsweringServiceMeta,
} from "./contractor-answering-service";
import ElectricianAnsweringService, {
  meta as electricianAnsweringServiceMeta,
} from "./electrician-answering-service";
import VeterinaryAnsweringService, {
  meta as veterinaryAnsweringServiceMeta,
} from "./veterinary-answering-service";
import TowingAnsweringService, {
  meta as towingAnsweringServiceMeta,
} from "./towing-answering-service";
import HowToForwardCallsToAnAnsweringService, {
  meta as howToForwardCallsToAnAnsweringServiceMeta,
} from "./how-to-forward-calls-to-an-answering-service";
import ApartmentAnsweringService, {
  meta as apartmentAnsweringServiceMeta,
} from "./apartment-answering-service";
import HowToSetUpEmergencyCallEscalation, {
  meta as howToSetUpEmergencyCallEscalationMeta,
} from "./how-to-set-up-emergency-call-escalation";
import HomeCareAnsweringService, {
  meta as homeCareAnsweringServiceMeta,
} from "./home-care-answering-service";
import MissedCallTextBack, {
  meta as missedCallTextBackMeta,
} from "./missed-call-text-back";

import SalonAnsweringService, {
  meta as salonAnsweringServiceMeta,
} from "./salon-answering-service";
import FuneralHomeAnsweringService, {
  meta as funeralHomeAnsweringServiceMeta,
} from "./funeral-home-answering-service";
import AiVoiceAgentVsChatbotVsIvr, {
  meta as aiVoiceAgentVsChatbotVsIvrMeta,
} from "./ai-voice-agent-vs-chatbot-vs-ivr";
import TwilioVsDialpadVsFreshworksVsEliseai, {
  meta as twilioVsDialpadVsFreshworksVsEliseaiMeta,
} from "./twilio-vs-dialpad-vs-freshworks-vs-eliseai";
import BestAiReceptionistForDentalPractices, {
  meta as bestAiReceptionistForDentalPracticesMeta,
} from "./best-ai-receptionist-for-dental-practices";
import BestAiPhoneAnsweringForRestaurants, {
  meta as bestAiPhoneAnsweringForRestaurantsMeta,
} from "./best-ai-phone-answering-for-restaurants";
import BestAiReceptionistForHomeServices, {
  meta as bestAiReceptionistForHomeServicesMeta,
} from "./best-ai-receptionist-for-home-services";
import MedicalAnsweringServicePricing, {
  meta as medicalAnsweringServicePricingMeta,
} from "./medical-answering-service-pricing";
import BilingualAnsweringService, {
  meta as bilingualAnsweringServiceMeta,
} from "./bilingual-answering-service";
import ChiropracticAnsweringService, {
  meta as chiropracticAnsweringServiceMeta,
} from "./chiropractic-answering-service";
import HomeServicesAnsweringService, {
  meta as homeServicesAnsweringServiceMeta,
} from "./home-services-answering-service";
import LiveAnsweringService, {
  meta as liveAnsweringServiceMeta,
} from "./live-answering-service";
import AccountingAnsweringService, {
  meta as accountingAnsweringServiceMeta,
} from "./accounting-answering-service";
import InsuranceAnsweringService, {
  meta as insuranceAnsweringServiceMeta,
} from "./insurance-answering-service";
import BestAiInteriorDesignTools, {
  meta as bestAiInteriorDesignToolsMeta,
} from "./best-ai-interior-design-tools";
import BestAiCadGenerator, {
  meta as bestAiCadGeneratorMeta,
} from "./best-ai-cad-generator";
import ProfessionalVoicemailGreeting, {
  meta as professionalVoicemailGreetingMeta,
} from "./professional-voicemail-greeting";
import OutsourcedReceptionist, {
  meta as outsourcedReceptionistMeta,
} from "./outsourced-receptionist";
import BestAiAnsweringServiceForVeterinaryClinics, {
  meta as bestAiAnsweringServiceForVeterinaryClinicsMeta,
} from "./best-ai-answering-service-for-veterinary-clinics";
import GoogleVoiceForBusiness, {
  meta as googleVoiceForBusinessMeta,
} from "./google-voice-for-business";
import GoogleVoiceAlternatives, {
  meta as googleVoiceAlternativesMeta,
} from "./google-voice-alternatives";
import IkeaRoomPlanner, {
  meta as ikeaRoomPlannerMeta,
} from "./ikea-room-planner";
import BestWoodworkingDesignSoftware, {
  meta as bestWoodworkingDesignSoftwareMeta,
} from "./best-woodworking-design-software";
import BestFenceDesignSoftware, {
  meta as bestFenceDesignSoftwareMeta,
} from "./best-fence-design-software";
import BestWindowAndDoorVisualizer, {
  meta as bestWindowAndDoorVisualizerMeta,
} from "./best-window-and-door-visualizer";
import BestLightingDesignSoftware, {
  meta as bestLightingDesignSoftwareMeta,
} from "./best-lighting-design-software";
import BestStairDesignSoftware, {
  meta as bestStairDesignSoftwareMeta,
} from "./best-stair-design-software";
import BestStlRepairSoftware, {
  meta as bestStlRepairSoftwareMeta,
} from "./best-stl-repair-software";
import BestDwgViewer, { meta as bestDwgViewerMeta } from "./best-dwg-viewer";
import BestGarageDoorVisualizer, {
  meta as bestGarageDoorVisualizerMeta,
} from "./best-garage-door-visualizer";
import BestGCodeViewer, { meta as bestGCodeViewerMeta } from "./best-g-code-viewer";
import BestDeckDesignSoftware, {
  meta as bestDeckDesignSoftwareMeta,
} from "./best-deck-design-software";
import BestOrthographicDrawingSoftware, {
  meta as bestOrthographicDrawingSoftwareMeta,
} from "./best-orthographic-drawing-software";
import BestPergolaDesignSoftware, {
  meta as bestPergolaDesignSoftwareMeta,
} from "./best-pergola-design-software";
import BestStlToDxfConverter, {
  meta as bestStlToDxfConverterMeta,
} from "./best-stl-to-dxf-converter";
import BestCoffeeShopDesignSoftware, {
  meta as bestCoffeeShopDesignSoftwareMeta,
} from "./best-coffee-shop-design-software";
import BestSalonDesignSoftware, {
  meta as bestSalonDesignSoftwareMeta,
} from "./best-salon-design-software";
import BestStepTo3mfConverter, {
  meta as bestStepTo3mfConverterMeta,
} from "./best-step-to-3mf-converter";
import BestGlbToStlConverter, {
  meta as bestGlbToStlConverterMeta,
} from "./best-glb-to-stl-converter";
import BestRetailStoreDesignSoftware, {
  meta as bestRetailStoreDesignSoftwareMeta,
} from "./best-retail-store-design-software";
import HouseRenderingCost3d, {
  meta as houseRenderingCost3dMeta,
} from "./3d-house-rendering-cost";
import StepToStl, { meta as stepToStlMeta } from "./step-to-stl";
import CedreoAlternatives, {
  meta as cedreoAlternativesMeta,
} from "./cedreo-alternatives";
import WindowTreatmentVisualizer, {
  meta as windowTreatmentVisualizerMeta,
} from "./window-treatment-visualizer";
import SldprtToStl, { meta as sldprtToStlMeta } from "./sldprt-to-stl";
import InteriorRenderingCost, {
  meta as interiorRenderingCostMeta,
} from "./interior-rendering-cost";
import DxfViewer, { meta as dxfViewerMeta } from "./dxf-viewer";
import HotelRoomDesignSoftware, {
  meta as hotelRoomDesignSoftwareMeta,
} from "./hotel-room-design-software";
import DentalOfficeDesign, {
  meta as dentalOfficeDesignMeta,
} from "./dental-office-design";
import StepViewer, {
  meta as stepViewerMeta,
} from "./step-viewer";
import ThreeMfFile, { meta as threeMfFileMeta } from "./3mf-file";
import ThreeMfToStl, { meta as threeMfToStlMeta } from "./3mf-to-stl";
import FireplaceVisualizer, {
  meta as fireplaceVisualizerMeta,
} from "./fireplace-visualizer";
import AwningVisualizer, {
  meta as awningVisualizerMeta,
} from "./awning-visualizer";
import MeshmixerAlternatives, {
  meta as meshmixerAlternativesMeta,
} from "./meshmixer-alternatives";
import MuralMockup, { meta as muralMockupMeta } from "./mural-mockup";
import ExplodedView, { meta as explodedViewMeta } from "./exploded-view";
import GymDesignSoftware, {
  meta as gymDesignSoftwareMeta,
} from "./gym-design-software";
import SolidworksViewer, {
  meta as solidworksViewerMeta,
} from "./solidworks-viewer";

export type PostMeta = {
  slug: string;
  title: string;
  description: string;
  date: string;
  updated: string;
  readingTime: string;
  tag: string;
  hero: string;
  heroAlt: string;
  heroWidth: number;
  heroHeight: number;
  heroCredit?: string;
  heroCreditUrl?: string;
  /** Raster (webp/png) image for og:image & schema - required when hero is an SVG, which social crawlers won't render. */
  ogImage?: string;
  keywords: string[];
  sections: { id: string; title: string }[];
  faqs: FaqItem[];
  /**
   * Ranking posts only: the ordered shortlist the article evaluates, emitted as
   * ItemList JSON-LD alongside BlogPosting. Position is meaningful - index 0 is
   * the article's first pick - so only set this where the prose actually ranks.
   */
  itemList?: { name: string; description: string; url?: string }[];
};

export type Post = PostMeta & {
  Body: ComponentType;
  author: AuthorKey;
  /** Industry landing page this post is the topical twin of, if any. */
  industry?: IndustrySlug;
};

// Posts that map onto an industry landing page. Rendered as an inbound
// "Built for {industry}?" link in the post template - the industry pages'
// only editorial inbound links, which they otherwise lack entirely.
const postIndustry: Record<string, IndustrySlug> = {
  "dental-answering-service": "dentists",
  "medical-answering-service": "medical",
  "hvac-answering-service": "home-services",
  "ai-receptionist-for-home-services": "home-services",
  "law-firm-answering-service": "law-firms",
  "real-estate-answering-service": "real-estate",
  "property-management-answering-service": "property-management",
  "plumbing-answering-service": "home-services",
  "roofing-answering-service": "home-services",
  "contractor-answering-service": "home-services",
  "electrician-answering-service": "home-services",
  "apartment-answering-service": "property-management",
  "best-ai-receptionist-for-dental-practices": "dentists",
  "best-ai-phone-answering-for-restaurants": "restaurants",
  "best-ai-receptionist-for-home-services": "home-services",
  "medical-answering-service-pricing": "medical",
  "chiropractic-answering-service": "medical",
  "home-services-answering-service": "home-services",
};

const postAuthors: Record<string, AuthorKey> = {
  "can-an-ai-receptionist-replace-a-human-receptionist": "matus",
  "how-to-choose-an-ai-receptionist": "brano",
  "real-estate-answering-service": "matus",
  "ai-receptionist-pricing": "brano",
  "do-ai-voices-sound-human-on-the-phone": "matus",
  "hvac-answering-service": "brano",
  "dental-answering-service": "brano",
  "law-firm-answering-service": "matus",
  "ai-receptionist-prompts": "matus",
  "ai-receptionist-for-home-services": "brano",
  "ai-receptionist-vs-virtual-receptionist-vs-answering-service": "matus",
  "cost-of-a-missed-call": "brano",
  "after-hours-answering-service": "matus",
  "bilingual-ai-receptionist": "brano",
  "24-7-ai-receptionist": "matus",
  "how-to-replace-front-desk-receptionist-with-ai": "brano",
  "medical-answering-service": "matus",
  "best-ai-receptionist": "matus",
  "ai-receptionist-for-it-companies": "brano",
  "ai-receptionist-appointment-booking": "brano",
  "answering-service-for-small-business": "brano",
  "answering-service-cost": "matus",
  "virtual-receptionist-pricing": "brano",
  "property-management-answering-service": "matus",
  "24-hour-answering-service": "brano",
  "plumbing-answering-service": "matus",
  "telephone-answering-service": "brano",
  "roofing-answering-service": "matus",
  "contractor-answering-service": "brano",
  "electrician-answering-service": "matus",
  "veterinary-answering-service": "brano",
  "towing-answering-service": "matus",
  "how-to-forward-calls-to-an-answering-service": "brano",
  "apartment-answering-service": "matus",
  "how-to-set-up-emergency-call-escalation": "brano",
  "home-care-answering-service": "brano",
  "missed-call-text-back": "brano",
  "salon-answering-service": "matus",
  "funeral-home-answering-service": "brano",
  "ai-voice-agent-vs-chatbot-vs-ivr": "matus",
  "twilio-vs-dialpad-vs-freshworks-vs-eliseai": "brano",
  "best-ai-receptionist-for-dental-practices": "brano",
  "best-ai-phone-answering-for-restaurants": "matus",
  "best-ai-receptionist-for-home-services": "brano",
  "medical-answering-service-pricing": "brano",
  "bilingual-answering-service": "matus",
  "chiropractic-answering-service": "matus",
  "home-services-answering-service": "matus",
  "live-answering-service": "matus",
  "accounting-answering-service": "brano",
  "insurance-answering-service": "matus",
  "best-ai-interior-design-tools": "matus",
  "best-ai-cad-generator": "matus",
  "professional-voicemail-greeting": "matus",
  "outsourced-receptionist": "matus",
  "best-ai-answering-service-for-veterinary-clinics": "matus",
  "google-voice-for-business": "brano",
  "google-voice-alternatives": "matus",
  "ikea-room-planner": "matus",
  "best-woodworking-design-software": "matus",
  "best-fence-design-software": "matus",
  "best-window-and-door-visualizer": "matus",
  "best-stair-design-software": "matus",
  "best-lighting-design-software": "matus",
  "best-stl-repair-software": "matus",
  "best-dwg-viewer": "matus",
  "best-garage-door-visualizer": "matus",
  "best-g-code-viewer": "matus",
  "best-deck-design-software": "matus",
  "best-orthographic-drawing-software": "matus",
  "best-pergola-design-software": "matus",
  "best-stl-to-dxf-converter": "matus",
  "best-coffee-shop-design-software": "matus",
  "best-step-to-3mf-converter": "matus",
  "best-salon-design-software": "matus",
  "best-glb-to-stl-converter": "matus",
  "best-retail-store-design-software": "matus",
  "3d-house-rendering-cost": "matus",
  "step-to-stl": "matus",
  "cedreo-alternatives": "matus",
  "window-treatment-visualizer": "matus",
  "3mf-file": "matus",
  "fireplace-visualizer": "matus",
  "3mf-to-stl": "matus",
  "awning-visualizer": "matus",
  "meshmixer-alternatives": "matus",
  "mural-mockup": "matus",
  "exploded-view": "matus",
  "sldprt-to-stl": "matus",
  "interior-rendering-cost": "matus",
  "dxf-viewer": "matus",
  "hotel-room-design-software": "matus",
  "dental-office-design": "matus",
  "step-viewer": "matus",
  "gym-design-software": "matus",
  "solidworks-viewer": "matus",
};

// Every module, retired ones included. Retired posts stay registered only so
// their translations can read their facts; nothing public lists them (the
// sitemap reads this list only to emit those translations' rows).
export const allPosts: Post[] = [
  { ...canAiReplaceReceptionistMeta, Body: CanAiReplaceReceptionist },
  { ...howToChooseAiReceptionistMeta, Body: HowToChooseAiReceptionist },
  { ...realEstateAnsweringServiceMeta, Body: RealEstateAnsweringService },
  { ...aiReceptionistPricingMeta, Body: AiReceptionistPricing },
  { ...doAiVoicesSoundHumanMeta, Body: DoAiVoicesSoundHuman },
  { ...hvacAnsweringServiceMeta, Body: HvacAnsweringService },
  { ...dentalAnsweringServiceMeta, Body: DentalAnsweringService },
  { ...lawFirmAnsweringServiceMeta, Body: LawFirmAnsweringService },
  { ...aiReceptionistPromptsMeta, Body: AiReceptionistPrompts },
  { ...aiReceptionistForHomeServicesMeta, Body: AiReceptionistForHomeServices },
  { ...aiVsVirtualVsAnsweringServiceMeta, Body: AiVsVirtualVsAnsweringService },
  { ...costOfAMissedCallMeta, Body: CostOfAMissedCall },
  { ...afterHoursAnsweringServiceMeta, Body: AfterHoursAnsweringService },
  { ...bilingualAiReceptionistMeta, Body: BilingualAiReceptionist },
  {
    ...twentyFourSevenAiReceptionistMeta,
    Body: TwentyFourSevenAiReceptionist,
  },
  {
    ...howToReplaceFrontDeskReceptionistMeta,
    Body: HowToReplaceFrontDeskReceptionist,
  },
  { ...medicalAnsweringServiceMeta, Body: MedicalAnsweringService },
  { ...bestAiReceptionistMeta, Body: BestAiReceptionist },
  {
    ...aiReceptionistForItCompaniesMeta,
    Body: AiReceptionistForItCompanies,
  },
  {
    ...aiReceptionistAppointmentBookingMeta,
    Body: AiReceptionistAppointmentBooking,
  },
  {
    ...answeringServiceForSmallBusinessMeta,
    Body: AnsweringServiceForSmallBusiness,
  },
  { ...answeringServiceCostMeta, Body: AnsweringServiceCost },
  { ...virtualReceptionistPricingMeta, Body: VirtualReceptionistPricing },
  {
    ...propertyManagementAnsweringServiceMeta,
    Body: PropertyManagementAnsweringService,
  },
  {
    ...twentyFourHourAnsweringServiceMeta,
    Body: TwentyFourHourAnsweringService,
  },
  { ...plumbingAnsweringServiceMeta, Body: PlumbingAnsweringService },
  { ...telephoneAnsweringServiceMeta, Body: TelephoneAnsweringService },
  { ...roofingAnsweringServiceMeta, Body: RoofingAnsweringService },
  { ...contractorAnsweringServiceMeta, Body: ContractorAnsweringService },
  { ...electricianAnsweringServiceMeta, Body: ElectricianAnsweringService },
  { ...veterinaryAnsweringServiceMeta, Body: VeterinaryAnsweringService },
  { ...towingAnsweringServiceMeta, Body: TowingAnsweringService },
  {
    ...howToForwardCallsToAnAnsweringServiceMeta,
    Body: HowToForwardCallsToAnAnsweringService,
  },
  { ...apartmentAnsweringServiceMeta, Body: ApartmentAnsweringService },
  {
    ...howToSetUpEmergencyCallEscalationMeta,
    Body: HowToSetUpEmergencyCallEscalation,
  },
  { ...homeCareAnsweringServiceMeta, Body: HomeCareAnsweringService },
  { ...missedCallTextBackMeta, Body: MissedCallTextBack },
  { ...salonAnsweringServiceMeta, Body: SalonAnsweringService },
  { ...funeralHomeAnsweringServiceMeta, Body: FuneralHomeAnsweringService },
  {
    ...aiVoiceAgentVsChatbotVsIvrMeta,
    Body: AiVoiceAgentVsChatbotVsIvr,
  },
  {
    ...twilioVsDialpadVsFreshworksVsEliseaiMeta,
    Body: TwilioVsDialpadVsFreshworksVsEliseai,
  },
  {
    ...bestAiReceptionistForDentalPracticesMeta,
    Body: BestAiReceptionistForDentalPractices,
  },
  {
    ...bestAiPhoneAnsweringForRestaurantsMeta,
    Body: BestAiPhoneAnsweringForRestaurants,
  },
  {
    ...bestAiReceptionistForHomeServicesMeta,
    Body: BestAiReceptionistForHomeServices,
  },
  {
    ...medicalAnsweringServicePricingMeta,
    Body: MedicalAnsweringServicePricing,
  },
  { ...bilingualAnsweringServiceMeta, Body: BilingualAnsweringService },
  { ...chiropracticAnsweringServiceMeta, Body: ChiropracticAnsweringService },
  {
    ...homeServicesAnsweringServiceMeta,
    Body: HomeServicesAnsweringService,
  },
  { ...liveAnsweringServiceMeta, Body: LiveAnsweringService },
  { ...accountingAnsweringServiceMeta, Body: AccountingAnsweringService },
  { ...insuranceAnsweringServiceMeta, Body: InsuranceAnsweringService },
  { ...bestAiInteriorDesignToolsMeta, Body: BestAiInteriorDesignTools },
  { ...bestAiCadGeneratorMeta, Body: BestAiCadGenerator },
  {
    ...professionalVoicemailGreetingMeta,
    Body: ProfessionalVoicemailGreeting,
  },
  { ...outsourcedReceptionistMeta, Body: OutsourcedReceptionist },
  {
    ...bestAiAnsweringServiceForVeterinaryClinicsMeta,
    Body: BestAiAnsweringServiceForVeterinaryClinics,
  },
  { ...googleVoiceForBusinessMeta, Body: GoogleVoiceForBusiness },
  { ...googleVoiceAlternativesMeta, Body: GoogleVoiceAlternatives },
  { ...ikeaRoomPlannerMeta, Body: IkeaRoomPlanner },
  {
    ...bestWoodworkingDesignSoftwareMeta,
    Body: BestWoodworkingDesignSoftware,
  },
  { ...bestFenceDesignSoftwareMeta, Body: BestFenceDesignSoftware },
  { ...bestWindowAndDoorVisualizerMeta, Body: BestWindowAndDoorVisualizer },
  { ...bestStairDesignSoftwareMeta, Body: BestStairDesignSoftware },
  { ...bestLightingDesignSoftwareMeta, Body: BestLightingDesignSoftware },
  { ...bestStlRepairSoftwareMeta, Body: BestStlRepairSoftware },
  { ...bestDwgViewerMeta, Body: BestDwgViewer },
  { ...bestGarageDoorVisualizerMeta, Body: BestGarageDoorVisualizer },
  { ...bestGCodeViewerMeta, Body: BestGCodeViewer },
  { ...bestDeckDesignSoftwareMeta, Body: BestDeckDesignSoftware },
  {
    ...bestOrthographicDrawingSoftwareMeta,
    Body: BestOrthographicDrawingSoftware,
  },
  { ...bestPergolaDesignSoftwareMeta, Body: BestPergolaDesignSoftware },
  { ...bestStlToDxfConverterMeta, Body: BestStlToDxfConverter },
  { ...bestCoffeeShopDesignSoftwareMeta, Body: BestCoffeeShopDesignSoftware },
  { ...bestStepTo3mfConverterMeta, Body: BestStepTo3mfConverter },
  { ...bestSalonDesignSoftwareMeta, Body: BestSalonDesignSoftware },
  { ...bestGlbToStlConverterMeta, Body: BestGlbToStlConverter },
  {
    ...bestRetailStoreDesignSoftwareMeta,
    Body: BestRetailStoreDesignSoftware,
  },
  { ...houseRenderingCost3dMeta, Body: HouseRenderingCost3d },
  { ...stepToStlMeta, Body: StepToStl },
  { ...cedreoAlternativesMeta, Body: CedreoAlternatives },
  { ...sldprtToStlMeta, Body: SldprtToStl },
  { ...interiorRenderingCostMeta, Body: InteriorRenderingCost },
  { ...dxfViewerMeta, Body: DxfViewer },
  { ...hotelRoomDesignSoftwareMeta, Body: HotelRoomDesignSoftware },
  { ...dentalOfficeDesignMeta, Body: DentalOfficeDesign },
  { ...stepViewerMeta, Body: StepViewer },
  { ...gymDesignSoftwareMeta, Body: GymDesignSoftware },
  { ...solidworksViewerMeta, Body: SolidworksViewer },
  { ...windowTreatmentVisualizerMeta, Body: WindowTreatmentVisualizer },
  { ...threeMfFileMeta, Body: ThreeMfFile },
  { ...fireplaceVisualizerMeta, Body: FireplaceVisualizer },
  { ...threeMfToStlMeta, Body: ThreeMfToStl },
  { ...awningVisualizerMeta, Body: AwningVisualizer },
  { ...meshmixerAlternativesMeta, Body: MeshmixerAlternatives },
  { ...muralMockupMeta, Body: MuralMockup },
  { ...explodedViewMeta, Body: ExplodedView },
]
  .map((p) => ({
    ...p,
    author: postAuthors[p.slug] ?? defaultAuthorKey,
    industry: postIndustry[p.slug],
  }))
  .sort((a, b) => (a.date < b.date ? 1 : -1));

/** Live English posts: what the index, sitemap, llms.txt and related links show. */
export const posts: Post[] = allPosts.filter((p) => !isRetiredBlogPost(p.slug));

export function getPost(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug);
}

/**
 * Any post, retired or not. Only for code that needs a translation's English
 * source (posts-registry); an English page must use getPost so a retired post
 * can never render on its old URL.
 */
export function getSourcePost(slug: string): Post | undefined {
  return allPosts.find((p) => p.slug === slug);
}

// Words too generic to signal topical similarity between posts.
const RELATED_STOPWORDS = new Set([
  "ai",
  "receptionist",
  "receptionists",
  "virtual",
  "answering",
  "service",
  "services",
  "phone",
  "call",
  "calls",
  "business",
  "small",
  "guide",
  "2026",
  "how",
  "what",
  "much",
  "does",
  "cost",
  "for",
  "with",
  "the",
  "and",
]);

function topicWords(p: PostMeta): Set<string> {
  const words = [...p.keywords, p.title, p.slug.replace(/-/g, " ")]
    .join(" ")
    .toLowerCase()
    .split(/[^a-z0-9/]+/)
    .filter((w) => w.length > 2 && !RELATED_STOPWORDS.has(w));
  return new Set(words);
}

/**
 * Topically closest posts (shared tag + keyword overlap), newest first on ties.
 * `includeRetired` is for translations: a retired post's localized version is
 * still live in its locale, so it may both ask for and be offered as related.
 */
export function relatedPosts(
  slug: string,
  n = 3,
  { includeRetired = false }: { includeRetired?: boolean } = {},
): Post[] {
  const pool = includeRetired ? allPosts : posts;
  const current = pool.find((p) => p.slug === slug);
  if (!current) return pool.slice(0, n);
  const currentWords = topicWords(current);
  return pool
    .filter((p) => p.slug !== slug)
    .map((p) => {
      let overlap = 0;
      for (const w of topicWords(p)) if (currentWords.has(w)) overlap++;
      return { p, score: (p.tag === current.tag ? 2 : 0) + overlap };
    })
    .sort((a, b) => b.score - a.score || (a.p.date < b.p.date ? 1 : -1))
    .slice(0, n)
    .map((x) => x.p);
}

export function formatDate(date: string): string {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
