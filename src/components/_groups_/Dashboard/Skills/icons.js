import SketchIcon from '@ui/SVG/stack/SketchIcon';
import FigmaIcon from '@ui/SVG/stack/FigmaIcon';
import PhotoshopIcon from '@ui/SVG/stack/PhotoshopIcon';
import IllustratorIcon from '@ui/SVG/stack/IllustratorIcon';
import XdIcon from '@ui/SVG/stack/XdIcon';

import IdeaIcon from '@ui/SVG/stack/IdeaIcon';
import ProductIcon from '@ui/SVG/stack/ProductIcon';
import SystemIcon from '@ui/SVG/stack/SystemIcon';
import UserFlowIcon from '@ui/SVG/stack/UserFlowIcon';
import UserReasearchIcon from '@ui/SVG/stack/UserReasearchIcon';

const techIcons = [ProductIcon, SystemIcon, IdeaIcon, UserReasearchIcon, UserFlowIcon];
const skillIcons = [
  {type: 'photoshop', icon: PhotoshopIcon},
  {type: 'figma', icon: FigmaIcon},
  {type: 'illustrator', icon: IllustratorIcon},
  {type: 'sketch', icon: SketchIcon},
  {type: 'xd', icon: XdIcon}
];

export { 
  techIcons,
  skillIcons
};