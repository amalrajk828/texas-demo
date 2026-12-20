# Legacy Product Components Cleanup Checklist

Per `docs/reference/1_Products_Changes.pdf` ("Remove hidden components only after reusing their content"), the following **27 files** inside `components/products/` have **0 imports** across `app/` and `components/`.

Their relevant content (such as Prover descriptions and Control Room ergonomic sections) has already been incorporated into the v3 catalog (`data/catalog/provers.ts`, `data/catalog/automation-and-control-room.ts`, `data/catalog/product-enrichments.ts`). None of these files have been deleted yet — review and approve before deleting:

- `components/products/AnalyzersEhSection.tsx`
- `components/products/AnalyzersTypesSection.tsx`
- `components/products/BadgeCard.tsx`
- `components/products/BadgeList.tsx`
- `components/products/BigCard.tsx`
- `components/products/BigCardGrid.tsx`
- `components/products/ControlRoomErgonomicSection.tsx`
- `components/products/ControlRoomServicesSection.tsx`
- `components/products/ControlRoomStandardsSection.tsx`
- `components/products/FlowMetersCustodyTransferSection.tsx`
- `components/products/FlowMetersFhLabSection.tsx`
- `components/products/FlowMetersKemSection.tsx`
- `components/products/FlowMetersProversSection.tsx`
- `components/products/FlowMetersTechnologiesSection.tsx`
- `components/products/IconCard.tsx`
- `components/products/IconCardGrid.tsx`
- `components/products/KeyApplications.tsx`
- `components/products/ProductPageCtaBanner.tsx`
- `components/products/ProductPageHero.tsx`
- `components/products/ProductPageIntro.tsx`
- `components/products/ProductPageProductsList.tsx`
- `components/products/ProductPageProductsListItem.tsx`
- `components/products/types.ts`
- `components/products/common/ProductHeroLottie.tsx`
- `components/products/common/ProductHeroWithTrunk.tsx`
- `components/products/common/VantaNet.tsx`
- `components/products/common/VantaTrunk.tsx`
