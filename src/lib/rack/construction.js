export const RackConstruction = {
  buildSilhouette(width, height) {
    return {
      shoulderWidth: width,
      bodyWidth: width * 0.85,
      height,
      waistY: height * 0.85,
    };
  }
};
