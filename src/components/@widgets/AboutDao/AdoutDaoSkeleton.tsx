import React from 'react';
import ContentLoader from 'react-content-loader';
import colors from 'root/constants/colors';

const AdoutDaoSkeleton: React.FC = (props) => (
  <ContentLoader
    speed={2}
    width="100%"
    height={63}
    viewBox="0 0 300 63"
    backgroundColor={colors.skeletonBackground}
    foregroundColor={colors.skeletonForeground}
    preserveAspectRatio="none"
    {...props}
  >
    <rect x="0" y="0" rx="5" ry="5" width="100%" height="9" />
    <rect x="0" y="18" rx="5" ry="5" width="93.3%" height="9" />
    <rect x="0" y="36" rx="5" ry="5" width="100%" height="9" />
    <rect x="0" y="54" rx="5" ry="5" width="81.6%" height="9" />
  </ContentLoader>
);

export default AdoutDaoSkeleton;
