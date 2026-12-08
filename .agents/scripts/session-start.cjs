try {
  console.log(
    JSON.stringify({
      injectSteps: [
        {
          systemMessage: {
            systemMessage:
              'Services Showcase workspace active. Read reference-data/PROJECT_BRIEF.md and reference-data/PRICING_AND_SALES_KIT.md before scaffolding.',
          },
        },
      ],
    })
  );
} catch {
  console.log(JSON.stringify({}));
}
