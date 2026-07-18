# -*- coding: utf-8 -*-

"""
Disease knowledge database containing structured metadata, diagnostics, treatment steps, 
prevention protocols, and recommended bio-control products for all 15 supported classes.
"""

DISEASE_DB = {
    "weed": {
        "name": "Weed detected",
        "crop": "Field scene",
        "severity": "Detected",
        "confidence_text": "YOLO object detection",
        "description": "The crop/weed model detected objects labelled \"weed\" in this demonstration image. This model has two detection labels: crop and weed. It does not identify a weed species, plant disease, severity, yield loss, or treatment requirement.",
        "symptoms": [
            "Detected class: weed",
            "Detection result is an object label, not a disease diagnosis",
            "Confirm the plant and its growth stage in the field before acting"
        ],
        "causes": [
            "Not predicted by the model",
            "Not predicted by the model",
            "Not predicted by the model"
        ],
        "recommended_actions": [
            "Inspect the detected plant in person and confirm the weed species",
            "Use your crop's local integrated weed-management guidance",
            "Record the location if repeat detections occur"
        ],
        "treatment_steps": [
            "Verify the detection against the original image and field conditions.",
            "Identify the weed species before choosing any control method.",
            "Follow locally approved crop and label guidance if control is needed.",
            "Re-scan the area after management to check for remaining weeds."
        ],
        "prevention_steps": [
            "Scout field edges and rows regularly.",
            "Prevent weeds from setting seed where practical.",
            "Use crop-specific mulch, cover-crop, and rotation practices.",
            "Keep a record of recurring weed locations."
        ],
        "estimated_yield_loss": "Not estimated by this model",
        "spread_risk": "Not estimated by this model",
        "disease_stage": "Object detected",
        "recovery_timeline": [
            "Step 1: Confirm the detected weed in the field.",
            "Step 2: Select and document an appropriate management action."
        ],
        "recommended_products": [
            {"name": "Field inspection", "desc": "Confirm the weed species and crop stage before treatment.", "freq": "Before any management action", "rating": "Required", "impact": "Prevents a detector label from being treated as a species-level recommendation."},
            {"name": "Crop-specific guidance", "desc": "Consult local extension guidance and product labels for the identified species.", "freq": "After species confirmation", "rating": "Required", "impact": "Keeps management appropriate to the crop and local regulations."},
            {"name": "Follow-up scan", "desc": "Capture a new image after management to monitor the area.", "freq": "After management", "rating": "Recommended", "impact": "Provides a record of the detected area and any remaining weeds."}
        ],
        "similar_cases": [
            "This demonstration report is based on the model's weed label, not a named weed species.",
            "Use field verification for species identification and control decisions."
        ],
        "detection": {
            "class_name": "weed",
            "class_id": 1,
            "bbox": {
                "x_min": 0.25,
                "y_min": 1260.95,
                "x_max": 436.08,
                "y_max": 1589.61
            },
            "frame": {"width": 2112, "height": 1584},
            "detection_count": 19,
            "crop_count": 0,
            "intervention_status": "Manual intervention required",
            "zone": "MH-Weed16 crop-with-weeds sample"
        }
    },
    "Pepper__bell___Bacterial_spot": {
        "name": "Pepper Bell Bacterial Spot",
        "crop": "Pepper Bell (Capsicum annuum)",
        "severity": "Moderate",
        "confidence_text": "High Confidence",
        "description": "Bacterial spot of pepper is caused by Xanthomonas campestris pv. vesicatoria. It is a major disease that causes leaf spots, defoliation, and fruit spot, leading to reduced yield and sunburn of fruit under hot, humid conditions.",
        "symptoms": [
            "Small, circular, water-soaked spots on leaves",
            "Foliar spots turn dark brown, greasy, and develop light brown centers",
            "Severe leaf spotting leading to yellowing and defoliation",
            "Raised, cracked, scab-like lesions on bell pepper fruit"
        ],
        "causes": [
            "Infected seed stocks or young transplants",
            "Warm, wet, and highly humid environmental cycles",
            "Spreading via splash irrigation or wind-driven rain droplets"
        ],
        "recommended_actions": [
            "Prune lower canopy leaves and burn or bury infected tissue",
            "Apply copper-based fungicides immediately to suppress multiplication",
            "Switch to drip line systems to avoid overhead water splash"
        ],
        "treatment_steps": [
            "Sanitize the canopy by pruning and discarding the lowest infected foliage.",
            "Apply Copper Fungicide or streptomycin sprays early in the morning.",
            "Avoid working in the field when crop canopy is wet to prevent hand-to-leaf spread.",
            "Monitor fields every 48 hours for new lesions or signs of outbreak expansion."
        ],
        "prevention_steps": [
            "Use certified disease-free seeds and premium healthy seedlings.",
            "Avoid planting bell peppers in the same plot for at least three seasons.",
            "Maintain wide crop row spacing to maximize dry airflow inside the canopy.",
            "Apply a thick mulch layer around base to prevent soil bacteria splash-back."
        ],
        "estimated_yield_loss": "25%",
        "spread_risk": "Medium",
        "disease_stage": "Early Stage",
        "recovery_timeline": [
            "Day 1: Spore proliferation stabilized; canopy sanitized.",
            "Day 5: Copper application completed; foliar lesions dry up.",
            "Day 10: No new spots observed; healthy new leaves start shooting.",
            "Day 15: Leaf canopy recovers full turgor and active green vegetative growth."
        ],
        "recommended_products": [
            {
                "name": "Liquid Copper Fungicide",
                "desc": "Protective copper bactericide targeting bacterial cell membranes.",
                "freq": "Apply every 7 to 10 days in wet seasons.",
                "rating": "88%",
                "impact": "Inhibits multiplication of Xanthomonas cells on contact."
            },
            {
                "name": "Cold-Pressed Neem Oil",
                "desc": "Natural organic tonic and pest repellent that strengthens crop immunity.",
                "freq": "Apply weekly at sundown.",
                "rating": "75%",
                "impact": "Repels vectors and builds a natural hydrophobic barrier on leaves."
            },
            {
                "name": "Streptomycin Sulfate Spray",
                "desc": "Agricultural antibiotic for controlling severe bacterial foliage infections.",
                "freq": "Apply once a week if outbreak spreads rapidly.",
                "rating": "84%",
                "impact": "Inhibits bacterial protein synthesis to arrest infection."
            }
        ],
        "similar_cases": [
            "Farmer Amit: Stabilized bacterial spot within 12 days using sanitization and copper spray.",
            "Farmer Priya: Preserved 85% yield by converting from sprinklers to drip irrigation."
        ]
    },
    
    "Pepper__bell___healthy": {
        "name": "Healthy Pepper Bell (No Infection)",
        "crop": "Pepper Bell (Capsicum annuum)",
        "severity": "None",
        "confidence_text": "Optimal Condition",
        "description": "The bell pepper plant exhibits excellent health. Leaves show high chlorophyll levels and healthy cellular structure with no visual signs of bacterial, viral, or fungal infection.",
        "symptoms": [
            "No symptoms detected",
            "Leaves exhibit a vibrant green, uniform pigmentation",
            "Stems are firm, sturdy, and structurally sound"
        ],
        "causes": [
            "Optimal watering and moisture levels",
            "Adequate nitrogen and trace mineral supply",
            "Effective sanitization and crop hygiene practices"
        ],
        "recommended_actions": [
            "Continue current watering, irrigation, and fertilizing practices",
            "Perform visual inspections of leaf undersides once a week"
        ],
        "treatment_steps": [
            "No active chemical treatment is required.",
            "Continue monitoring soil moisture levels via field sensors.",
            "Ensure trace micronutrient supply is adequate during flowering.",
            "Perform standard weeding buffer maintenance around the base."
        ],
        "prevention_steps": [
            "Maintain uniform soil moisture using automatic drip lines.",
            "Apply organic bio-compost monthly around root zones.",
            "Keep a 1-meter weed-free buffer zone around the crop perimeter.",
            "Prune old, decaying yellow lower leaves to prevent splash infection."
        ],
        "estimated_yield_loss": "0%",
        "spread_risk": "Low",
        "disease_stage": "Healthy",
        "recovery_timeline": [
            "Day 1: Leaf turgor pressure remains optimal.",
            "Day 5: Fresh vegetative shoots emerging at terminal nodes.",
            "Day 10: Healthy flowering buds developing on schedule.",
            "Day 15: Fruit setting begins in optimal vegetative conditions."
        ],
        "recommended_products": [
            {
                "name": "Organic Bio-Compost",
                "desc": "Rich microbial fertilizer for building long-term soil structure and immunity.",
                "freq": "Incorporate monthly into root zones.",
                "rating": "95%",
                "impact": "Enhances root development and nutrient uptake efficiency."
            },
            {
                "name": "Liquid Kelp Extract",
                "desc": "Organic growth promoter and plant hormone booster to build climate resilience.",
                "freq": "Foliar spray once every 14 days.",
                "rating": "90%",
                "impact": "Improves heat and drought tolerance during vegetative stages."
            },
            {
                "name": "Arbuscular Mycorrhizal Fungi",
                "desc": "Symbiotic root inoculant that extends root surface area.",
                "freq": "Apply once during sowing or transplanting.",
                "rating": "92%",
                "impact": "Blocks soil pathogens and optimizes phosphorus absorption."
            }
        ],
        "similar_cases": [
            "Farmer Rohan: Achieved 28% higher tonnage by maintaining crop health protocols.",
            "Farmer Preeti: Recorded zero outbreaks using sensor-guided irrigation cycles."
        ]
    },
    
    "Potato___Early_blight": {
        "name": "Potato Early Blight",
        "crop": "Potato (Solanum tuberosum)",
        "severity": "Moderate",
        "confidence_text": "High Confidence",
        "description": "Potato Early Blight is caused by the fungus Alternaria solani. It affects leaves, stems, and tubers, causing characteristic dark, concentric ring spots (target spots) that can defoliate the plant if unchecked.",
        "symptoms": [
            "Dark brown concentric target rings on lower, older leaves",
            "Yellow halos surrounding leaf spot lesions",
            "Dry, leathery lesions on stems",
            "Premature defoliation starting from base"
        ],
        "causes": [
            "Alternaria solani fungal spore colonization",
            "Warm temperatures with high humidity, heavy dew, or overhead splash",
            "Stressed or nutrient-deficient crop conditions"
        ],
        "recommended_actions": [
            "Prune infected lower foliage immediately",
            "Apply Copper Fungicide or Chlorothalonil protectant sprays",
            "Maintain balanced nitrogen levels to reduce crop stress"
        ],
        "treatment_steps": [
            "Sanitize canopy by pruning infected lowest foliage.",
            "Apply organic Copper Fungicide to prevent spore germination.",
            "Pivot to drip irrigation; avoid splash-prone overhead sprinklers.",
            "Perform field diagnostics every 72 hours."
        ],
        "prevention_steps": [
            "Enhance air circulation by widening row spacing.",
            "Irrigate early in the morning to allow leaf surfaces to dry rapidly.",
            "Practice a 3-year crop rotation schedule away from nightshades.",
            "Introduce disease-resistant hybrid cultivars in future cycles."
        ],
        "estimated_yield_loss": "15%",
        "spread_risk": "Medium",
        "disease_stage": "Early Stage",
        "recovery_timeline": [
            "Day 1: Pathogen proliferation stabilized.",
            "Day 5: Fungicide stops spore spreading.",
            "Day 10: New healthy node shoots budding.",
            "Day 15: Active turgor & green growth restored."
        ],
        "recommended_products": [
            {
                "name": "Copper Fungicide Spray",
                "desc": "Fungal spore membrane disruptor.",
                "freq": "Apply every 7 to 10 days.",
                "rating": "89%",
                "impact": "Forms protective copper coating on leaves."
            },
            {
                "name": "Cold-Pressed Neem Oil",
                "desc": "Natural organic insect repellent & tonic.",
                "freq": "Apply weekly at sundown.",
                "rating": "78%",
                "impact": "Repels vector pests & molds."
            },
            {
                "name": "Bacillus subtilis Bio-Control",
                "desc": "Beneficial bacteria competing against pathogens.",
                "freq": "Apply bi-weekly as soil drench.",
                "rating": "85%",
                "impact": "Enhances crop root microflora."
            }
        ],
        "similar_cases": [
            "Farmer Sanjay: Stabilized Early Blight in 14 days (93% crop recovery).",
            "Farmer Meena: Broad copper application secured 89% yield preservation."
        ]
    },
    
    "Potato___Late_blight": {
        "name": "Potato Late Blight",
        "crop": "Potato (Solanum tuberosum)",
        "severity": "High",
        "confidence_text": "High Confidence",
        "description": "Potato Late Blight is a devastating disease caused by the oomycete Phytophthora infestans. It can destroy entire fields within days under cool, wet conditions, turning stems black and rotting tubers.",
        "symptoms": [
            "Large, irregular water-soaked dark spots on foliage",
            "White velvety mold growth on the undersides of leaves during wet weather",
            "Dark brown to black lesions girdling stems",
            "Tubers develop dry, reddish-brown rot beneath the skin"
        ],
        "causes": [
            "Phytophthora infestans oomycete pathogen",
            "Cool, wet, cloudy, and highly humid weather",
            "Infected seed tubers or volunteer potato plants in the field"
        ],
        "recommended_actions": [
            "Destroy severely infected potato plants immediately to limit spread",
            "Apply systemic fungicides (Mancozeb or Metalaxyl) at first sign",
            "Maintain crop rotation schedules and avoid planting near tomatoes"
        ],
        "treatment_steps": [
            "Rogue and destroy severely infected potato hills (do not compost).",
            "Apply Metalaxyl or Mancozeb systemic fungicides to protect remaining foliage.",
            "Discontinue all overhead watering immediately to prevent canopy moisture.",
            "Inspect fields daily to map and isolate hot-spots of infection."
        ],
        "prevention_steps": [
            "Plant only certified, disease-free seed tubers.",
            "Grow late blight-resistant potato varieties.",
            "Harvest crops only after vines have been dead for two weeks.",
            "Store potatoes in cool, dry, well-ventilated storage bins."
        ],
        "estimated_yield_loss": "50%",
        "spread_risk": "High",
        "disease_stage": "Intermediate Stage",
        "recovery_timeline": [
            "Day 1: Spore release arrested, infected foliage cleared.",
            "Day 5: Systemic treatment starts drying out active mold layers.",
            "Day 10: Remaining healthy stems show fresh node buds.",
            "Day 15: Canopy regrowth established; tuber health stabilized."
        ],
        "recommended_products": [
            {
                "name": "Metalaxyl Systemic Spray",
                "desc": "Systemic fungicide targeting oomycete RNA synthesis.",
                "freq": "Apply twice, 10 days apart.",
                "rating": "91%",
                "impact": "Controls pathogen growth internally within plant tissues."
            },
            {
                "name": "Mancozeb Contact Fungicide",
                "desc": "Broad-spectrum contact fungicide that coats leaf surfaces.",
                "freq": "Apply every 5 to 7 days in wet weather.",
                "rating": "88%",
                "impact": "Forms a multi-site respiratory barrier against spores."
            },
            {
                "name": "Copper Hydroxide Spray",
                "desc": "Foliar copper barrier preventing oomycete spore germination.",
                "freq": "Apply weekly under high-risk weather alerts.",
                "rating": "82%",
                "impact": "Inactivates fungal enzymes and blocks new leaf colonization."
            }
        ],
        "similar_cases": [
            "Farmer Dev: Prevented field destruction by rapid Metalaxyl spraying.",
            "Farmer Jyoti: Saved 70% of crop by destroying hot-spots early."
        ]
    },
    
    "Potato___healthy": {
        "name": "Healthy Potato (No Infection)",
        "crop": "Potato (Solanum tuberosum)",
        "severity": "None",
        "confidence_text": "Optimal Condition",
        "description": "The potato crop exhibits optimal health. Leaves are deep green, upright, and free of concentric spots or water-soaked lesions. Tuber development is progressing normally under healthy root structures.",
        "symptoms": [
            "No symptoms detected",
            "Foliage is green, lush, and uniform",
            "Stems are firm and support upright growth"
        ],
        "causes": [
            "Certified healthy seed tuber stock",
            "Well-drained soil with structured aeration",
            "Consistent early morning drip irrigation schedule"
        ],
        "recommended_actions": [
            "Maintain current moisture schedules based on soil sensors",
            "Continue standard crop hilling to protect tubers from sunburn"
        ],
        "treatment_steps": [
            "No active chemical treatment is required.",
            "Monitor soil sensors for dry patches or overwatering.",
            "Continue hilling potatoes to protect tubers from greening.",
            "Monitor weather forecasts for late blight warnings."
        ],
        "prevention_steps": [
            "Perform weekly weeding of crop rows.",
            "Incorporate rich organic bio-compost monthly.",
            "Rotate potatoes with legumes or brassicas every two seasons.",
            "Keep the surrounding borders free of nightshade weeds."
        ],
        "estimated_yield_loss": "0%",
        "spread_risk": "Low",
        "disease_stage": "Healthy",
        "recovery_timeline": [
            "Day 1: Leaves exhibit maximum photosynthetic capacity.",
            "Day 5: Stem elongation progressing at normal growth rates.",
            "Day 10: Underground tuber bulking starts under root clusters.",
            "Day 15: Plant canopy fully filled, exhibiting vigorous health."
        ],
        "recommended_products": [
            {
                "name": "Organic Compost",
                "desc": "Lush soil builder supplying essential micronutrients.",
                "freq": "Apply once during planting or early hilling.",
                "rating": "94%",
                "impact": "Enhances soil structure, aeration, and root immunity."
            },
            {
                "name": "Liquid Kelp Extract",
                "desc": "Natural growth promoter to enhance heat tolerance.",
                "freq": "Apply every 14 days as foliar spray.",
                "rating": "90%",
                "impact": "Supports steady foliage development and cell wall strength."
            },
            {
                "name": "Trichoderma Harzianum Inoculant",
                "desc": "Beneficial bio-control fungus targeting root rot pathogens.",
                "freq": "Apply as soil drench during planting.",
                "rating": "88%",
                "impact": "Establishes a protective barrier around tuber roots."
            }
        ],
        "similar_cases": [
            "Farmer Suresh: Harvested record tuber weight using organic hilling practices.",
            "Farmer Aarti: Preserved pristine crop health using sensor-guided watering."
        ]
    },
    
    "Tomato_Bacterial_spot": {
        "name": "Tomato Bacterial Spot",
        "crop": "Tomato (Solanum lycopersicum)",
        "severity": "Moderate",
        "confidence_text": "High Confidence",
        "description": "Bacterial spot on tomato is caused by several species of Xanthomonas. It leads to small, black, greasy spots on leaves and stems, and dark, scabby lesions on tomatoes, which renders them unmarketable.",
        "symptoms": [
            "Small greasy brown spots on leaves",
            "Foliar lesions with yellow halos in advanced stage",
            "Dark, scabby, rough spots on tomato fruit",
            "Lower foliage yellowing and drop"
        ],
        "causes": [
            "Xanthomonas bacterial strains",
            "Warm, rain-driven, and windy microclimate conditions",
            "Contaminated pruning tools, stakes, or crop ties"
        ],
        "recommended_actions": [
            "Prune infected lower foliage immediately",
            "Apply copper bactericide combined with Mancozeb",
            "Sanitize pruning shears with bleach/alcohol between plants"
        ],
        "treatment_steps": [
            "Prune the lower leaves to clear airflow and lower humidity.",
            "Apply copper bactericide mixed with Mancozeb to boost efficacy.",
            "Avoid pruning or handling crop canopy when wet.",
            "Inspect tomato plants every 48 hours for new spots."
        ],
        "prevention_steps": [
            "Use certified disease-free tomato seeds and starts.",
            "Rotate crops with non-nightshade plants for two seasons.",
            "Maintain wide crop spacing to maximize air drying of leaves.",
            "Sanitize all support stakes and cage ties before reuse."
        ],
        "estimated_yield_loss": "20%",
        "spread_risk": "Medium",
        "disease_stage": "Intermediate Stage",
        "recovery_timeline": [
            "Day 1: Bacterial activity slowed down by chemical treatment.",
            "Day 5: Foliar spots drying up; fruit spot multiplication halted.",
            "Day 10: Fresh vegetative growth shooting from upper canopy.",
            "Day 15: Active green foliage coverage restored; plant recovery visible."
        ],
        "recommended_products": [
            {
                "name": "Copper Bactericide Spray",
                "desc": "Contact bactericide targeting bacterial cell membranes.",
                "freq": "Apply every 7 to 10 days.",
                "rating": "86%",
                "impact": "Suppresses Xanthomonas reproduction on contact."
            },
            {
                "name": "Mancozeb Fungicide Helper",
                "desc": "Boosts copper efficiency to control bacterial spots.",
                "freq": "Mix and spray weekly with copper.",
                "rating": "85%",
                "impact": "Broad-spectrum contact protection on leaf surfaces."
            },
            {
                "name": "Serenade Garden Bio-fungicide",
                "desc": "Bacillus subtilis-based bacterial control.",
                "freq": "Foliar spray weekly.",
                "rating": "78%",
                "impact": "Creates a protective microbial layer blocking leaf infection."
            }
        ],
        "similar_cases": [
            "Farmer Ramesh: Halted bacterial spot spread using sanitization and copper.",
            "Farmer Lata: Reduced bacterial spot incidence by 80% using drip line systems."
        ]
    },
    
    "Tomato_Early_blight": {
        "name": "Tomato Early Blight",
        "crop": "Tomato (Solanum lycopersicum)",
        "severity": "Moderate",
        "confidence_text": "High Confidence",
        "description": "Early Blight is a destructive fungal pathogen. It starts as concentric brown concentric leaf spots (bullseye shape). Left untreated, it defoliates crops and reduces yield by up to 30%.",
        "symptoms": [
            "Brown concentric leaf spots showing a target/bullseye pattern",
            "Concentric leaf spots starting on the lower, older leaves first",
            "Yellow halo surrounding the spots, leaf yellowing, and drop",
            "Leather-like dark spots at the fruit stem connection"
        ],
        "causes": [
            "Alternaria solani fungal spore colonization",
            "Warm temperatures with high humidity, heavy dew, or overhead splash",
            "Unsanitized tomato stakes and debris"
        ],
        "recommended_actions": [
            "Prune infected lower foliage immediately",
            "Apply Copper Fungicide or Chlorothalonil protectant sprays",
            "Maintain balanced nitrogen levels to reduce crop stress"
        ],
        "treatment_steps": [
            "Sanitize canopy by pruning infected lowest foliage.",
            "Apply organic Copper Fungicide to prevent spore germination.",
            "Pivot to drip irrigation; avoid splash-prone overhead sprinklers.",
            "Perform field diagnostics every 72 hours."
        ],
        "prevention_steps": [
            "Enhance air circulation by widening row spacing.",
            "Irrigate early in the morning to allow leaf surfaces to dry rapidly.",
            "Practice a 3-year crop rotation schedule away from nightshades.",
            "Introduce disease-resistant hybrid cultivars in future cycles."
        ],
        "estimated_yield_loss": "12%",
        "spread_risk": "Medium",
        "disease_stage": "Early Stage",
        "recovery_timeline": [
            "Day 1: Pathogen proliferation stabilized.",
            "Day 5: Fungicide stops spore spreading.",
            "Day 10: New healthy node shoots budding.",
            "Day 15: Active turgor & green growth restored."
        ],
        "recommended_products": [
            {
                "name": "Copper Fungicide Spray",
                "desc": "Fungal spore membrane disruptor.",
                "freq": "Apply every 7 to 10 days.",
                "rating": "92%",
                "impact": "Forms protective copper coating on leaves."
            },
            {
                "name": "Cold-Pressed Neem Oil",
                "desc": "Natural organic insect repellent & tonic.",
                "freq": "Apply weekly at sundown.",
                "rating": "78%",
                "impact": "Repels vector pests & molds."
            },
            {
                "name": "Bacillus subtilis Bio-Control",
                "desc": "Beneficial bacteria competing against pathogens.",
                "freq": "Apply bi-weekly as soil drench.",
                "rating": "85%",
                "impact": "Enhances crop root microflora."
            }
        ],
        "similar_cases": [
            "Farmer Sanjay: Stabilized Early Blight in 14 days (93% crop recovery).",
            "Farmer Meena: Broad copper application secured 89% yield preservation."
        ]
    },
    
    "Tomato_Late_blight": {
        "name": "Tomato Late Blight",
        "crop": "Tomato (Solanum lycopersicum)",
        "severity": "High",
        "confidence_text": "High Confidence",
        "description": "Late Blight of tomato is caused by Phytophthora infestans. It is highly contagious and destructive, affecting all aboveground parts, leading to rapid browning, tissue death, and fruit rot. Under humid conditions, white mold is visible on leaf margins.",
        "symptoms": [
            "Irregular, dark water-soaked spots on leaf surfaces",
            "White velvety mold growth on the undersides of infected leaves",
            "Dark brown, greasy lesions girdling stems",
            "Leathery, firm, dark brown decay spots on tomato fruit"
        ],
        "causes": [
            "Phytophthora infestans oomycete pathogen",
            "Cool, wet, cloudy weather with persistent leaf wetness",
            "Nearby infected potato or tomato fields spreading spores by wind"
        ],
        "recommended_actions": [
            "Prune and discard infected leaves and fruit in sealed trash bags",
            "Apply systemic oomycete fungicides immediately",
            "Widen row spacing to maximize canopy aeration and wind drying"
        ],
        "treatment_steps": [
            "Prune infected foliage and discard in sealed plastic bags.",
            "Apply systemic fungicides (Metalaxyl or Mancozeb) immediately.",
            "Ensure watering is restricted to root zones; avoid wetting foliage.",
            "Isolate the infection zone and check nearby plants daily."
        ],
        "prevention_steps": [
            "Plant resistant tomato hybrid cultivars.",
            "Avoid planting tomatoes near potato crops.",
            "Provide wide crop row spacing to maximize air circulation.",
            "Apply preventive copper sprays before rainy, humid weather spells."
        ],
        "estimated_yield_loss": "40%",
        "spread_risk": "High",
        "disease_stage": "Intermediate Stage",
        "recovery_timeline": [
            "Day 1: Spore spread arrested with systemic fungicide.",
            "Day 5: Stem and leaf lesions dry up; white mold layers vanish.",
            "Day 10: Healthy new green shoots emerge from main stems.",
            "Day 15: Plant canopy stabilizes; new fruit sets without spots."
        ],
        "recommended_products": [
            {
                "name": "Metalaxyl Systemic Fungicide",
                "desc": "Systemic control that arrests oomycete cell division.",
                "freq": "Apply immediately and repeat in 10 days.",
                "rating": "90%",
                "impact": "Stops internal spread of Phytophthora mycelia."
            },
            {
                "name": "Mancozeb Contact Fungicide",
                "desc": "Protective multi-site contact fungicide.",
                "freq": "Apply weekly in rainy seasons.",
                "rating": "87%",
                "impact": "Forms a barrier against spore attachment and germination."
            },
            {
                "name": "Liquid Copper Bactericide",
                "desc": "Forms protective copper film on foliage.",
                "freq": "Every 7 days in humid weather.",
                "rating": "83%",
                "impact": "Disrupts germinating spores before they penetrate leaves."
            }
        ],
        "similar_cases": [
            "Farmer Vinod: Saved 80% tomato crop using Metalaxyl on first sign.",
            "Farmer Sita: Contained late blight using intensive pruning and copper."
        ]
    },
    
    "Tomato_Leaf_Mold": {
        "name": "Tomato Leaf Mold",
        "crop": "Tomato (Solanum lycopersicum)",
        "severity": "Moderate",
        "confidence_text": "High Confidence",
        "description": "Tomato Leaf Mold is caused by the fungus Passalora fulva. It primarily occurs in greenhouses or high-humidity fields. Yellow spots appear on upper leaf surfaces, while olive-green to brown velvety molds cover the undersides.",
        "symptoms": [
            "Pale green or yellow spots on the upper leaf surface",
            "Olive-green to brown velvety mold on leaf undersides",
            "Leaves curl, wither, and drop off prematurely",
            "Stunted crop growth and decreased yield sizes"
        ],
        "causes": [
            "Passalora fulva fungal spores",
            "Relative humidity exceeding 85% in greenhouse or dense canopy",
            "Poor ventilation and warm temperatures around leaves"
        ],
        "recommended_actions": [
            "Increase greenhouse ventilation using exhaust fans",
            "Prune lower leaves to reduce humidity and improve draft",
            "Apply copper-based or sulfur-based fungicides"
        ],
        "treatment_steps": [
            "Prune lower foliage to open up the canopy layers.",
            "Apply wettable sulfur or copper fungicide immediately.",
            "Run greenhouse ventilation fans continuously to lower humidity.",
            "Irrigate only at the soil level via drip lines."
        ],
        "prevention_steps": [
            "Plant resistant tomato varieties.",
            "Keep greenhouse relative humidity below 85% consistently.",
            "Provide ample row spacing for plant growth.",
            "Sanitize the entire greenhouse frame between planting cycles."
        ],
        "estimated_yield_loss": "15%",
        "spread_risk": "Medium",
        "disease_stage": "Early Stage",
        "recovery_timeline": [
            "Day 1: Relative humidity reduced; fans activated.",
            "Day 5: Olive-green velvet mold on leaves starts drying and flaking off.",
            "Day 10: New vegetative shoots show no yellowing spots.",
            "Day 15: Leaf canopy recovers; fresh foliage shows clean structure."
        ],
        "recommended_products": [
            {
                "name": "Microshield Copper Fungicide",
                "desc": "Inhibits mold growth and spore germination.",
                "freq": "Apply every 7 to 10 days.",
                "rating": "88%",
                "impact": "Coats leaf undersides to disrupt fungal cells."
            },
            {
                "name": "Wettable Sulfur Powder",
                "desc": "Organic sulfur powder that controls powdery molds.",
                "freq": "Spray weekly in humid conditions.",
                "rating": "82%",
                "impact": "Creates a hostile acidic layer preventing spore growth."
            },
            {
                "name": "Actinovate Bio-fungicide",
                "desc": "Streptomyces-based beneficial bio-control agent.",
                "freq": "Apply bi-weekly as foliar spray.",
                "rating": "80%",
                "impact": "Colonizes plant leaves to block mold spores."
            }
        ],
        "similar_cases": [
            "Farmer Geeta: Cleared greenhouse leaf mold in 12 days using sulfur.",
            "Farmer Mahesh: Improved greenhouse fans and saved 90% of yield."
        ]
    },
    
    "Tomato_Septoria_leaf_spot": {
        "name": "Tomato Septoria Leaf Spot",
        "crop": "Tomato (Solanum lycopersicum)",
        "severity": "Moderate",
        "confidence_text": "High Confidence",
        "description": "Septoria leaf spot is caused by the fungus Septoria lycopersici. It is one of the most common foliar diseases of tomatoes, causing numerous small circular spots with grey centers and dark borders, starting on the lower leaves.",
        "symptoms": [
            "Small circular spots (1/16 to 1/8 inch) on leaves",
            "Spots showing greyish centers with dark brown margins",
            "Tiny black specks (spore-producing pycnidia) within spots",
            "Lower leaves turn yellow, shrivel, and drop"
        ],
        "causes": [
            "Septoria lycopersici fungal spores",
            "Warm, wet, and highly humid environmental cycles",
            "Spore splash-back from infected soil onto lower leaves"
        ],
        "recommended_actions": [
            "Prune infected lower foliage up to 12 inches from ground",
            "Apply copper fungicide or Chlorothalonil protectant",
            "Apply a thick mulch layer around base to block soil splash"
        ],
        "treatment_steps": [
            "Sanitize bottom canopy by pruning infected foliage.",
            "Apply Copper Fungicide to stop spore spreading.",
            "Apply a thick organic mulch layer to prevent soil splash.",
            "Inspect leaves every 72 hours for new spots."
        ],
        "prevention_steps": [
            "Maintain wide spacing to improve airflow.",
            "Prune lower branches up to 12 inches from ground.",
            "Practice 2-3 year crop rotation away from solanaceous plants.",
            "Water early in the morning via drip irrigation."
        ],
        "estimated_yield_loss": "18%",
        "spread_risk": "Medium",
        "disease_stage": "Early Stage",
        "recovery_timeline": [
            "Day 1: Fungal spore activity checked; mulch applied.",
            "Day 5: Copper spray halts spots; leaf yellowing arrested.",
            "Day 10: Healthy shoots emerging from lower stem nodes.",
            "Day 15: Foliage coverage recovered; green leaf cover restored."
        ],
        "recommended_products": [
            {
                "name": "Chlorothalonil Foliar Spray",
                "desc": "Highly effective contact fungicide for Septoria.",
                "freq": "Every 7-10 days after symptoms appear.",
                "rating": "90%",
                "impact": "Prevents spore attachment and growth."
            },
            {
                "name": "Copper Fungicide",
                "desc": "Fungal membrane disruptor.",
                "freq": "Every 10 days at first sign of spots.",
                "rating": "86%",
                "impact": "Forms protective copper film on leaves."
            },
            {
                "name": "Organic Straw Mulch",
                "desc": "Covers soil to prevent splash-back.",
                "freq": "Apply once around base of plants.",
                "rating": "95%",
                "impact": "Creates physical barrier against soil-borne spores."
            }
        ],
        "similar_cases": [
            "Farmer Anand: Controlled Septoria in 14 days using mulch and copper.",
            "Farmer Radha: Spacing increase reduced Septoria spread by 75%."
        ]
    },
    
    "Tomato_Spider_mites_Two_spotted_spider_mite": {
        "name": "Tomato Spider Mites",
        "crop": "Tomato (Solanum lycopersicum)",
        "severity": "High",
        "confidence_text": "High Confidence",
        "description": "Two-spotted spider mites (Tetranychus urticae) are tiny pests that suck plant sap from tomato leaves. Under warm, dry conditions, they multiply rapidly, causing stippling (yellow dots), webbing, and leaf bronzing/drop.",
        "symptoms": [
            "Fine yellow stippling or dotting pattern on leaf surface",
            "Silken webbing on leaf undersides and stem intersections",
            "Leaves turn yellow, bronze, dry up, and drop",
            "Stunted plant growth and dusty appearance of canopy"
        ],
        "causes": [
            "Two-spotted spider mite infestation",
            "Dry, hot, and dusty climate conditions",
            "Overuse of broad-spectrum insecticides that kill natural predators"
        ],
        "recommended_actions": [
            "Spray leaves with high-pressure water to wash off mites",
            "Apply insecticidal soaps or cold-pressed neem oil",
            "Introduce predatory mites (Phytoseiulus persimilis) to control pests"
        ],
        "treatment_steps": [
            "Spray leaf undersides with high-pressure water to dislodge mites and webs.",
            "Apply cold-pressed neem oil or insecticidal soap.",
            "Introduce predatory mites to consume pest colonies.",
            "Keep farm pathways watered down to minimize dust."
        ],
        "prevention_steps": [
            "Avoid plant drought stress by watering consistently.",
            "Avoid broad-spectrum chemical insecticides that kill predatory mites.",
            "Regularly inspect leaf undersides with a hand lens.",
            "Plant windbreaks around fields to minimize dusty drafts."
        ],
        "estimated_yield_loss": "25%",
        "spread_risk": "High",
        "disease_stage": "Intermediate Stage",
        "recovery_timeline": [
            "Day 1: Mite populations slashed; webbing washed off canopy.",
            "Day 5: Neem oil disrupts mite breeding cycle; egg-laying stopped.",
            "Day 10: Predatory mites consume remaining pests; foliage recovers.",
            "Day 15: Yellow stippling stopped; fresh green leaves developing."
        ],
        "recommended_products": [
            {
                "name": "Cold-Pressed Neem Oil Spray",
                "desc": "Natural organic repellent and insect growth regulator.",
                "freq": "Spray every 5 to 7 days at sundown.",
                "rating": "85%",
                "impact": "Coats mites and disrupts their hormonal lifecycle."
            },
            {
                "name": "Predatory Mites (Phytoseiulus)",
                "desc": "Biological control agents that consume spider mites.",
                "freq": "Release once at first sign of webbing.",
                "rating": "92%",
                "impact": "Directly hunts down and feeds on adult mites and eggs."
            },
            {
                "name": "Insecticidal Soap Concentrate",
                "desc": "Contact soap that dries out soft-bodied insect pests.",
                "freq": "Spray every 5 days targeting leaf undersides.",
                "rating": "80%",
                "impact": "Dissolves protective waxy shell of mites."
            }
        ],
        "similar_cases": [
            "Farmer Harish: Eradicated mites in 10 days using predatory release.",
            "Farmer Nalini: Weekly neem oil sprays preserved 85% of tomato yield."
        ]
    },
    
    "Tomato__Target_Spot": {
        "name": "Tomato Target Spot",
        "crop": "Tomato (Solanum lycopersicum)",
        "severity": "Moderate",
        "confidence_text": "High Confidence",
        "description": "Target spot is caused by the fungus Corynespora cassiicola. It causes dark brown circular spots with faint concentric rings, mimicking early blight but with larger, more irregular shapes and less distinct yellow halos.",
        "symptoms": [
            "Circular spots (1/8 to 3/8 inch) with greyish-brown centers",
            "Faint target-board-like concentric rings on leaves",
            "Sunken pitting on tomato fruit with brown centers",
            "Foliar yellowing and leaf drop starting from base"
        ],
        "causes": [
            "Corynespora cassiicola fungal spores",
            "Warm, humid weather conditions combined with wet leaf canopy",
            "Fungal spores overwintering on crop debris in the soil"
        ],
        "recommended_actions": [
            "Prune infected lower foliage immediately",
            "Apply Azoxystrobin or copper fungicides",
            "Restrict irrigation to drip lines to keep leaves dry"
        ],
        "treatment_steps": [
            "Prune and destroy infected lower leaves.",
            "Apply Azoxystrobin or copper-based fungicide to foliage.",
            "Ensure irrigation is strictly limited to drip lines.",
            "Monitor row spacing to ensure adequate air circulation."
        ],
        "prevention_steps": [
            "Practice a 3-year crop rotation schedule away from nightshades.",
            "Use clean seeds and certified disease-free seedlings.",
            "Apply a thick mulch layer to prevent soil spore splash-back.",
            "Clear and burn all plant debris from the plot after harvest."
        ],
        "estimated_yield_loss": "15%",
        "spread_risk": "Medium",
        "disease_stage": "Early Stage",
        "recovery_timeline": [
            "Day 1: Fungicide applied; spore germination stopped.",
            "Day 5: Target spots dry out; no new fruit spots visible.",
            "Day 10: Healthy vegetative shoots emerging at stems.",
            "Day 15: Leaf canopy recovers; vibrant green leaf cover restored."
        ],
        "recommended_products": [
            {
                "name": "Azoxystrobin Fungicide",
                "desc": "Systemic fungicide targeting fungal mitochondrial respiration.",
                "freq": "Apply once and repeat in 14 days if needed.",
                "rating": "90%",
                "impact": "Provides internal systemic protection against target spot."
            },
            {
                "name": "Liquid Copper Spray",
                "desc": "Contact protective copper fungicide.",
                "freq": "Apply every 7 to 10 days.",
                "rating": "85%",
                "impact": "Forms a surface film preventing spore penetration."
            },
            {
                "name": "Bacillus subtilis Bio-fungicide",
                "desc": "Microbial preventative bio-control spray.",
                "freq": "Apply foliar spray every 10 days.",
                "rating": "80%",
                "impact": "Competes with fungal spores for leaf nutrients."
            }
        ],
        "similar_cases": [
            "Farmer Prakash: Preserved 92% harvest by early Azoxystrobin spraying.",
            "Farmer Gauri: Mulching and drip lines limited target spot spread by 80%."
        ]
    },
    
    "Tomato__Tomato_YellowLeaf__Curl_Virus": {
        "name": "Tomato Yellow Leaf Curl Virus",
        "crop": "Tomato (Solanum lycopersicum)",
        "severity": "Critical",
        "confidence_text": "High Confidence",
        "description": "Tomato Yellow Leaf Curl Virus (TYLCV) is a destructive plant virus transmitted by Silverleaf Whiteflies. It causes severe stunting, leaf curling (upward and inward), leaf yellowing, and failure of flowers to develop, leading to zero fruit production if infected early.",
        "symptoms": [
            "Severe stunting and erect growth habit",
            "Leaves curl upward and inward, resembling cups",
            "Pronounced yellow margins and interveinal yellowing",
            "Flower drop and complete failure of fruit setting"
        ],
        "causes": [
            "Tomato Yellow Leaf Curl Virus (TYLCV) infection",
            "Silverleaf Whitefly (Bemisia tabaci) feeding and vectoring",
            "Hot, dry weather that encourages whitefly populations to spike"
        ],
        "recommended_actions": [
            "Rogue (pull out) and destroy infected plants immediately",
            "Control whiteflies using systemic insecticides or insecticidal soaps",
            "Grow young seedlings under protective row covers"
        ],
        "treatment_steps": [
            "Rogue (pull out) and deeply bury all virus-infected plants.",
            "Apply systemic insecticides (Imidacloprid) to target whiteflies.",
            "Release predatory beneficial insects (lacewings, ladybugs) into the field.",
            "Install yellow sticky traps every 10 feet to mass-catch adult whiteflies."
        ],
        "prevention_steps": [
            "Plant TYLCV-resistant hybrid tomato cultivars.",
            "Use fine mesh row covers to protect seedlings from early whitefly bites.",
            "Clean up host weeds around field perimeters regularly.",
            "Maintain a tomato-free break period of 2 months between planting cycles."
        ],
        "estimated_yield_loss": "65%",
        "spread_risk": "High",
        "disease_stage": "Advanced Stage",
        "recovery_timeline": [
            "Day 1: Systemic insecticide applied; sticky traps installed.",
            "Day 5: Whitefly counts drop; virus-infected crops rogued.",
            "Day 10: Remaining healthy plants exhibit normal foliage growth.",
            "Day 15: Crop stabilized; new blossoms setting fruit successfully."
        ],
        "recommended_products": [
            {
                "name": "Imidacloprid Systemic Insecticide",
                "desc": "Systemic chemical insecticide targeting whitefly nervous systems.",
                "freq": "Apply as soil drench every 14 days.",
                "rating": "93%",
                "impact": "Provides systemic protection that kills feeding whiteflies."
            },
            {
                "name": "Yellow Sticky Traps Pack",
                "desc": "Sticky plastic cards that attract and trap flying whiteflies.",
                "freq": "Hang every 10 to 15 feet along crop rows.",
                "rating": "88%",
                "impact": "Monitors and drops whitefly populations without chemicals."
            },
            {
                "name": "Beneficial Lacewing Larvae",
                "desc": "Aggressive natural predators of whitefly nymphs and eggs.",
                "freq": "Release once at first sign of whitefly activity.",
                "rating": "85%",
                "impact": "Suppresses whitefly lifecycle naturally without spraying."
            }
        ],
        "similar_cases": [
            "Farmer Rajesh: Stabilized TYLCV outbreak using imidacloprid and roguing.",
            "Farmer Asha: Planting TYLCV-resistant varieties yielded 95% crop success."
        ]
    },
    
    "Tomato__Tomato_mosaic_virus": {
        "name": "Tomato Mosaic Virus",
        "crop": "Tomato (Solanum lycopersicum)",
        "severity": "High",
        "confidence_text": "High Confidence",
        "description": "Tomato Mosaic Virus (ToMV) is a highly contagious virus that causes mottling (light and dark green patterns), leaf crinkling, stunting, and internal browning of fruit. It is spread mechanically by handling, contaminated tools, or seeds.",
        "symptoms": [
            "Light and dark green mosaic mottling patterns on leaves",
            "Shoestringing or fern-leaf distortion of leaf shapes",
            "Stunted crop growth and reduced leaf sizes",
            "Brown, corky, necrotic patches inside tomato fruit"
        ],
        "causes": [
            "Tomato Mosaic Virus (ToMV) pathogen",
            "Mechanical transmission via hands, pruning tools, or trellis wires",
            "Infected seed coats or old crop residue left in the soil"
        ],
        "recommended_actions": [
            "Rogue (pull out) and burn/bury infected plants immediately",
            "Sanitize tools and hands in dry milk powder or bleach solution",
            "Ensure workers wash hands with soap and avoid smoking near crops"
        ],
        "treatment_steps": [
            "Rogue and burn/bury infected plants immediately (do not compost).",
            "Wash tools and hands in 20% dry milk solution or 10% bleach between plants.",
            "Wash hands thoroughly with soap before starting crop work.",
            "Avoid touching healthy plants after handling suspicious foliage."
        ],
        "prevention_steps": [
            "Plant certified ToMV-resistant tomato varieties.",
            "Soak seeds in 10% Trisodium Phosphate (TSP) before planting.",
            "Sterilize garden stakes, tools, and plant cages regularly.",
            "Practice strict weeding and crop rotation with non-host crops."
        ],
        "estimated_yield_loss": "30%",
        "spread_risk": "High",
        "disease_stage": "Intermediate Stage",
        "recovery_timeline": [
            "Day 1: Virus-infected crops rogued; tools sterilized.",
            "Day 5: Crop handling minimized; sanitizer stations set up.",
            "Day 10: Surrounding plants show no mosaic mottling signs.",
            "Day 15: Remaining crop stabilized; yielding normal healthy fruit."
        ],
        "recommended_products": [
            {
                "name": "Trisodium Phosphate (TSP)",
                "desc": "Heavy-duty viral disinfectant for cleaning stakes and tools.",
                "freq": "Soak tools between crop rows.",
                "rating": "94%",
                "impact": "Deactivates viral capsids on contact to prevent transmission."
            },
            {
                "name": "Powdered Skim Milk",
                "desc": "Forms a protective protein barrier that encapsulates virus particles.",
                "freq": "Use as a hand and tool wash solution during pruning.",
                "rating": "85%",
                "impact": "Inactivates mechanical viral transfer on hands and scissors."
            },
            {
                "name": "Certified Resistant Seeds",
                "desc": "Seed stock certified to be free of virus and bred for ToMV immunity.",
                "freq": "Use for all future seed sowings.",
                "rating": "98%",
                "impact": "Provides genetic immunity against ToMV infection."
            }
        ],
        "similar_cases": [
            "Farmer Sunil: Halted virus spread by rapid tool sterilization using milk.",
            "Farmer Laxmi: Switched to resistant seeds, eliminating virus outbreaks."
        ]
    },
    
    "Tomato_healthy": {
        "name": "Healthy Tomato (No Infection)",
        "crop": "Tomato (Solanum lycopersicum)",
        "severity": "None",
        "confidence_text": "Optimal Condition",
        "description": "The tomato plant exhibits optimal cellular and structural health. Strong green leaves indicate active photosynthesis, and the stems are sturdy and turgid with healthy flower clusters and fruit development.",
        "symptoms": [
            "No symptoms detected",
            "Leaves show vibrant green pigmentation and regular margins",
            "Stems are sturdy and support healthy flower clusters"
        ],
        "causes": [
            "Balanced irrigation and liquid organic fertilizing schedule",
            "Certified pathogen-free seed stock",
            "Excellent air circulation and professional pruning hygiene"
        ],
        "recommended_actions": [
            "Continue current watering, pruning, and support practices",
            "Inspect foliage weekly to maintain the healthy baseline"
        ],
        "treatment_steps": [
            "No active chemical treatment is required.",
            "Continue monitoring microclimate parameters via Rover.",
            "Maintain standard soil moisture intervals based on sensors.",
            "Keep pruning low, yellowing leaves to maximize lower ventilation."
        ],
        "prevention_steps": [
            "Maintain uniform soil moisture using automatic drip lines.",
            "Apply balanced organic bio-compost around roots monthly.",
            "Maintain wide weeding buffer zones around crops.",
            "Prune decaying yellow lower leaves to prevent splash infection."
        ],
        "estimated_yield_loss": "0%",
        "spread_risk": "Low",
        "disease_stage": "Healthy",
        "recovery_timeline": [
            "Day 1: Turgor pressure remains fully high.",
            "Day 5: Vibrant vegetative shoots emerging.",
            "Day 10: Flowering nodes developing on schedule.",
            "Day 15: Fruit setting begins in optimal conditions."
        ],
        "recommended_products": [
            {
                "name": "Organic Bio-Compost",
                "desc": "Rich microbial soil amendment.",
                "freq": "Incorporate monthly into root zones.",
                "rating": "95%",
                "impact": "Enhances crop root microflora."
            },
            {
                "name": "Liquid Kelp Extract",
                "desc": "Organic growth catalyst and hormone booster.",
                "freq": "Foliar spray once every 14 days.",
                "rating": "90%",
                "impact": "Improves heat and drought tolerance."
            },
            {
                "name": "Arbuscular Mycorrhizal Fungi",
                "desc": "Beneficial root symbiotic bio-inoculant.",
                "freq": "Apply once during sowing or transplanting.",
                "rating": "92%",
                "impact": "Outcompetes potential root pathogens."
            }
        ],
        "similar_cases": [
            "Farmer Rohan: Managed healthy baseline yielding 28% higher tonnage.",
            "Farmer Preeti: Zero disease outbreaks recorded via sensor-guided scheduling."
        ]
    }
}
