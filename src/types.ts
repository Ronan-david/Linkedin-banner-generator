export interface TextStyle {
  fontSize: number;
  color: string;
  fontFamily: string;
}

export interface SkillIcon {
  id: string;
  name: string;
  color: string;
}

export interface BannerState {
  backgroundColor: string;
  title: string;
  subtitle: string;
  titleStyle: TextStyle;
  subtitleStyle: TextStyle;
  skills: SkillIcon[];
}
