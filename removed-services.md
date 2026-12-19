# Removed / Hidden Services Backup (`removed-services.md`)

This file records the **37 service pages** that exist in the codebase (`lib/services/registry-data.json` and static routes under `app/(v3)/service/`) but are **not** in the 43-item `Services` sheet of `TTS_Products_Solutions_Services_3.xlsx`.

Following the update to show **only the 43 Excel services** on `/services/`, in navigation, and in `app/sitemap.ts`, these 37 items were removed from `lib/services-listing.ts` and `app/sitemap.ts`. Their underlying route data (`lib/services/registry-data.json` and static `/service/...` folders) remains intact in case any service needs to be restored later.

---

## Summary
- **Active services shown on `/services/`:** 43 (exact match to Excel `Services` sheet)
- **Removed from listing & sitemap (archived below):** 37

---

## 1. Main Service Hub Overview Pages (4)

1. **Flow Measurement & Control System Solutions**
   - **Href:** `/service/flow-measurement-solutions/`
   - **Category:** `Main Services` (`flow-measurement-calibration`)
   - **Image:** `/images/services/calibration.jpg`
   - **Summary:** Metering control system upgrades, maintenance, and validation for custody metering systems — precision and compliance.

2. **Inspection & Testing**
   - **Href:** `/service/inspection-testing/`
   - **Category:** `Main Services` (`inspection-testing`)
   - **Image:** `/images/services/Usinage-2.jpg`
   - **Summary:** Comprehensive inspection and testing — equipment inspections, NDT, functional testing, and certification to industry standards.

3. **Industrial Process Automation Solutions**
   - **Href:** `/service/industrial-automation/`
   - **Category:** `Main Services` (`automation-engineering`)
   - **Image:** `/images/services/automation_full.jpg`
   - **Summary:** Total industrial automation — PLC, SCADA, HMI, custom software for oil & gas and industrial sectors.

4. **Constructions**
   - **Href:** `/service/constructions/`
   - **Category:** `Main Services` (`automation-engineering`)
   - **Image:** `/images/services/SKYLIGHT-GANTRY-scaled.jpg`
   - **Summary:** Gantry & structural fabrication, industrial facility design, piping, civil & mechanical construction, turnkey EPC execution.

---

## 2. Flow Measurement Services (1)

5. **Commissioning & After Sales Support**
   - **Href:** `/service/commissioning-and-after-sales-support/`
   - **Category:** `Flow Measurement Services` (`flow-measurement-calibration`)
   - **Image:** `/images/services/commissioning.png`
   - **Summary:** Seamless integration and performance of critical equipment — flow meters, metering skids, flow computers, and control systems.

---

## 3. Non-Destructive Testing (NDT) Sub-Method Pages (5)

6. **Ultrasonic Testing (UT)**
   - **Href:** `/service/ultrasonic-testing-ut/`
   - **Category:** `Non Destructive Testing` (`inspection-testing`)
   - **Image:** `/images/services/Non-Destructive-Testing-NDT.jpg.webp`
   - **Summary:** High-frequency sound waves to inspect internal structure — defect detection, thickness measurement, and weld quality verification.

7. **Radiographic Testing (RT)**
   - **Href:** `/service/radiographic-testing-rt/`
   - **Category:** `Non Destructive Testing` (`inspection-testing`)
   - **Image:** `/images/services/rgt.webp`
   - **Summary:** X-ray and gamma ray examination of internal material structure — voids, porosity, cracks, and weld discontinuities.

8. **Magnetic Particle Inspection (MT)**
   - **Href:** `/service/magnetic-particle-inspection-mt/`
   - **Category:** `Non Destructive Testing` (`inspection-testing`)
   - **Image:** `/images/services/Magnetic-Particle-Inspection.jpg`
   - **Summary:** Detects surface and near-surface defects in ferromagnetic materials — fast and effective with minimal surface preparation.

9. **Liquid / Dye Penetrant Examination (PT)**
   - **Href:** `/service/liquid-penetrant-dye-penetrant-examination-pt/`
   - **Category:** `Non Destructive Testing` (`inspection-testing`)
   - **Image:** `/images/services/PT.jpg`
   - **Summary:** Detects surface defects using capillary action — effective on metals, ceramics, plastics, and non-metallic materials.

10. **Visual Inspection (VI)**
    - **Href:** `/service/visual-inspection-vi/`
    - **Category:** `Non Destructive Testing` (`inspection-testing`)
    - **Image:** `/images/services/ndt.jpg`
    - **Summary:** Systematic visual examination of surfaces, welds, and components — the first step in any NDT program.

---

## 4. Mechanical Testing Sub-Method Pages (6)

11. **Macro and Micro Test**
    - **Href:** `/service/macro-and-micro-test/`
    - **Category:** `Mechanical Testing` (`inspection-testing`)
    - **Image:** `/images/services/Macro-and-Micro-Test.jpg`
    - **Summary:** Macro and micro mechanical tests studying material properties at different length scales — characterization, design optimization, and quality control.

12. **Fracture Test**
    - **Href:** `/service/fracture-test/`
    - **Category:** `Mechanical Testing` (`inspection-testing`)
    - **Image:** `/images/services/fracture-testing.jpg`
    - **Summary:** Fracture toughness tests measure a material's ability to resist growth of a pre-existing flaw — fatigue cracks, voids, or inconsistencies.

13. **Bend Test**
    - **Href:** `/service/bend-test/`
    - **Category:** `Mechanical Testing` (`inspection-testing`)
    - **Image:** `/images/services/Three_point_flexural_test-scaled.jpg`
    - **Summary:** Assesses material ability to withstand bending forces — evaluating ductility and soundness for structural applications.

14. **Impact Test**
    - **Href:** `/service/impact-test/`
    - **Category:** `Mechanical Testing` (`inspection-testing`)
    - **Image:** `/images/services/charpy_impact_test.jpg`
    - **Summary:** Measures resistance to sudden shock loading — Charpy and Izod impact testing critical for construction, automotive, and aerospace.

15. **Hardness Test**
    - **Href:** `/service/hardness-test/`
    - **Category:** `Mechanical Testing` (`inspection-testing`)
    - **Image:** `/images/services/Hardness-Test.jpg`
    - **Summary:** Measures material resistance to permanent deformation — Rockwell, Brinell, and Vickers hardness testing to international standards.

16. **Tensile Test**
    - **Href:** `/service/tensile-test/`
    - **Category:** `Mechanical Testing` (`inspection-testing`)
    - **Image:** `/images/services/tensile-test2.jpg`
    - **Summary:** Determines tensile strength, yield strength, and ductility of metals, plastics, ceramics, and composites under standardized loading conditions.

---

## 5. Specialized Inspection, Facade & Integrity Services (16)

17. **Advanced Inspection & Specialist NDT Services**
    - **Href:** `/service/specialized-inspection-service/`
    - **Category:** `Specialized Inspection Services` (`inspection-testing`)
    - **Image:** `/images/services/inspection-testing.jpg`
    - **Summary:** Phased Array Ultrasonic Testing, Eddy Current Testing, Corrosion Control, Metallurgical Analysis, and Lifting Equipment Inspection.

18. **Lifting Equipment Inspection**
    - **Href:** `/service/lifting-equipment-inspection/`
    - **Category:** `Specialized Inspection Services` (`inspection-testing`)
    - **Image:** `/images/services/lifting_equp.png`
    - **Summary:** Systematic inspection of cranes, hoists, forklifts, and elevators — certified inspectors identify defects, wear, and safety standard deviations.

19. **Hose Test**
    - **Href:** `/service/hose-test/`
    - **Category:** `Specialized Inspection Services` (`inspection-testing`)
    - **Image:** `/images/services/HOSE-TEST.jpg`
    - **Summary:** Quality assurance field water check for installed curtain walls, exterior windows and doors — identifies leakage vulnerabilities.

20. **Air Permeability Test**
    - **Href:** `/service/air-permeability-test/`
    - **Category:** `Specialized Inspection Services` (`inspection-testing`)
    - **Image:** `/images/services/AIR-PERMEABILITY-TEST.jpg`
    - **Summary:** Measures air infiltration through windows, doors, and curtain walls per ASTM E783 — locates air leakage paths.

21. **Water Penetration Test**
    - **Href:** `/service/water-penetration-test/`
    - **Category:** `Specialized Inspection Services` (`inspection-testing`)
    - **Image:** `/images/services/WATER-PENETRATION-TEST.jpg`
    - **Summary:** Determines whether leakage is present through windows, doors, and curtain wall systems from exterior to interior.

22. **Pullout Test**
    - **Href:** `/service/pullout-test/`
    - **Category:** `Specialized Inspection Services` (`inspection-testing`)
    - **Image:** `/images/services/ANCHORS-PULL-TESTING.jpg`
    - **Summary:** Determines strength and integrity of the bond between an anchor and embedded material — concrete or masonry structural anchorage testing.

23. **Exterior Windows, Doors & Curtain Wall Testing**
    - **Href:** `/service/exterior-windows-doors-curtain-wall-testing/`
    - **Category:** `Specialized Inspection Services` (`inspection-testing`)
    - **Image:** `/images/services/water-penetration.png`
    - **Summary:** Performance testing of exterior windows, doors, and curtain walls for water penetration, air permeability, and structural soundness.

24. **Torque Tightening & Bolt Tensioning**
    - **Href:** `/service/torque-tightening-bolt-tensioning/`
    - **Category:** `Specialized Inspection Services` (`inspection-testing`)
    - **Image:** `/images/services/torque.png`
    - **Summary:** Assesses tightness and preload of fasteners using calibrated torque sensors — proper installation and integrity of bolted connections.

25. **Heat Treatment Services**
    - **Href:** `/service/heat-treatment-services/`
    - **Category:** `Specialized Inspection Services` (`inspection-testing`)
    - **Image:** `/images/services/Heat-Treatment-Services.jpeg`
    - **Summary:** Low, mid, and high range temperature heating using electrical and fuel-fired methods — specialized on-site heat treatment for oil and gas.

26. **Metallurgical Services (PMI)**
    - **Href:** `/service/metallurgical-services/`
    - **Category:** `Specialized Inspection Services` (`inspection-testing`)
    - **Image:** `/images/services/Metallurgical-Services.jpg`
    - **Summary:** Positive Material Identification (PMI) — fast, non-destructive verification of chemical composition of metals and alloys.

27. **Corrosion Control Services**
    - **Href:** `/service/corrosion-control-services/`
    - **Category:** `Specialized Inspection Services` (`inspection-testing`)
    - **Image:** `/images/services/maxresdefault.jpg`
    - **Summary:** Techniques and strategies to prevent, mitigate, and manage corrosion in metals across oil & gas, construction, and marine industries.

28. **Gamma Ray Pipe Crawler**
    - **Href:** `/service/gamma-ray-pipe-crawler-inspection-systems/`
    - **Category:** `Specialized Inspection Services` (`inspection-testing`)
    - **Image:** `/images/services/jme-her-pipeline-crawler-buggy-controller.webp`
    - **Summary:** Battery-powered remote-controlled radiographic machine producing SWSI radiographs of circumferential welds in pipelines.

29. **Videoscope**
    - **Href:** `/service/videoscope/`
    - **Category:** `Specialized Inspection Services` (`inspection-testing`)
    - **Image:** `/images/services/Videoscope.webp`
    - **Summary:** Specialized visual inspection for areas accessible only through bends or turns — excellent image quality and recording capability.

30. **Magnetic Flux Leakage (MFL)**
    - **Href:** `/service/magnetic-flux-leakage/`
    - **Category:** `Specialized Inspection Services` (`inspection-testing`)
    - **Image:** `/images/services/Magnetic-Flux-Leakage.jpg`
    - **Summary:** Detects corrosion and pitting in steel pipelines and storage tanks by measuring magnetic field leakage at areas of metal loss.

31. **Time of Flight Diffraction (TOFD)**
    - **Href:** `/service/time-of-flight-diffraction/`
    - **Category:** `Specialized Inspection Services` (`inspection-testing`)
    - **Image:** `/images/services/time-of-flight-diffraction-tofd-ultrasonic-testing.jpg`
    - **Summary:** Uses ultrasonic pulse flight time to determine reflector position and size — automatically calculating crack tip depth by trigonometry.

32. **Eddy Current Testing**
    - **Href:** `/service/eddy-current-testing/`
    - **Category:** `Specialized Inspection Services` (`inspection-testing`)
    - **Image:** `/images/services/Eddy-Current-Testing.jpg`
    - **Summary:** Electronic probes find flaws in tubes and material surfaces using induced eddy currents running opposite to the probe-introduced current.

---

## 6. Constructions & Steel Fabrication Services (5)

33. **Supply and Installation of Suspended Access Equipment**
    - **Href:** `/service/supply-and-installation-of-suspended-access-equipments/`
    - **Category:** `Constructions` (`automation-engineering`)
    - **Image:** `/images/services/WINDOW-CLEANING-FACADE-CLEANING-BMU-CRADLE-ROOF-MACHINE-13-1-scaled.jpg`
    - **Summary:** Supply and installation of telescopic roof machines, twin track roof machines, powered cradles, recess cradles, monorails, and davit systems.

34. **High and Low Voltage Cable Steel Structure Supports**
    - **Href:** `/service/high-and-low-voltage-cable-steel-structure-supports/`
    - **Category:** `Constructions` (`automation-engineering`)
    - **Image:** `/images/services/Structural-Steel-Work.webp`
    - **Summary:** Design, fabrication, and erection of high and low voltage cable support structures, pathways, and steel structural supports.

35. **Hand Rail Fabrication**
    - **Href:** `/service/hand-rail-fabrication/`
    - **Category:** `Constructions` (`automation-engineering`)
    - **Image:** `/images/services/Handrail.jpeg`
    - **Summary:** Skilled creation of safety handrails and support structures — steel, aluminum, and durable materials compliant with safety regulations.

36. **Structural Steel Erection**
    - **Href:** `/service/structural-steel-erection/`
    - **Category:** `Constructions` (`automation-engineering`)
    - **Image:** `/images/services/Structural-Steel-Work.webp`
    - **Summary:** Pre-fabricated steel component assembly creating skeletal frameworks for buildings, bridges, and large industrial structures.

37. **Steel Fabrication**
    - **Href:** `/service/steel-fabrication/`
    - **Category:** `Constructions` (`automation-engineering`)
    - **Image:** `/images/services/Fabrication-Shop-Grinding.jpg`
    - **Summary:** Transforming raw steel into finished structures through cutting, bending, welding, and assembling — skids, pipework, and structural components.

---

## Note: Standalone Regional / SEO Landing Pages (Untouched, Separate From `/services/`)
These 5 top-level SEO landing routes live under `app/(v3)/` (outside `/service/` and `/services/`) and were not listed in the `Services` sheet:
- `/flow-meter-calibration-services-kuwait/`
- `/industrial-automation-services-dubai/`
- `/industrial-automation-services-kuwait/`
- `/plc-scada-systems-integration/`
- `/predictive-maintenance-condition-monitoring-gcc/`
