export type TaleParamType = {
  image: any;
  value: string;
};

export type Slide = {
  id: string;
  randomButtonId: string;
  slideParams: TaleParamType[];
};

export interface TaleParamsBlockProps {
  slides: Slide[];
  selectedOption: string | null;
  onOptionChange: any;
  className?: string;
  wideItems: boolean;
}
