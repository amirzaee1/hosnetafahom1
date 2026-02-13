
export enum NarrativeModel {
  Interaction = "تعامل دو نفر",
  SocialDistance = "فاصله اجتماعی",
  ColdToWarm = "عبور از حالت سرد به گرم",
  SharedSpace = "چند نفر در فضای مشترک",
  Contrast = "تضاد دو رویکرد",
  ClosenessGrowth = "رشد تدریجی نزدیکی",
  IndividualReflection = "فضای تأمل فردی",
  HumanNetwork = "شبکه انسانی طبیعی"
}

export interface PageContent {
  id: number;
  title?: string;
  text: string;
  narrativeModel: NarrativeModel;
  illustrationScenario: string;
  highlightIndices: number[]; // Indices of sentences to bold
  colorIndices: number[];     // Indices of sentences to color
}
