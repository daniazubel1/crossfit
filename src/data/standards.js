export const STRENGTH_STANDARDS = {
    // Powerlifting / Basic Strength
    deadlift: {
        standards: { beginner: 1.0, intermediate: 1.75, elite: 2.70 },
        muscles: ["Hamstrings", "Glutes", "Lower Back", "Core"],
        description: "The king of lifts. A compound movement that targets the entire posterior chain. Keep a neutral spine, engage your lats, and drive through the heels to stand tall.",
        videoUrl: "https://www.youtube.com/watch?v=op9kVnSso6Q"
    },
    back_squat: {
        standards: { beginner: 0.75, intermediate: 1.5, elite: 2.25 },
        muscles: ["Quadriceps", "Glutes", "Hamstrings", "Core"],
        description: "The primary lower-body strength builder. Place the bar on your upper back, keep your chest up, and descend until your hips are below your knees.",
        videoUrl: "https://www.youtube.com/watch?v=ultWZbUMPL8"
    },
    front_squat: {
        standards: { beginner: 0.6, intermediate: 1.2, elite: 1.8 },
        muscles: ["Quadriceps", "Core", "Upper Back"],
        description: "Focuses heavily on the quads and core stability. Keep your elbows high to maintain the rack position throughout the movement.",
        videoUrl: "https://www.youtube.com/watch?v=m4yLD-DIZy8"
    },
    overhead_squat: {
        standards: { beginner: 0.35, intermediate: 0.75, elite: 1.25 },
        muscles: ["Core", "Shoulders", "Quadriceps", "Balance"],
        description: "The ultimate test of midline stability and mobility. Keep the bar locked out overhead while performing a full depth squat.",
        videoUrl: "https://www.youtube.com/watch?v=pn8mqlcJxjs"
    },
    bench_press: {
        standards: { beginner: 0.5, intermediate: 1.0, elite: 1.5 },
        muscles: ["Pectorals", "Triceps", "Anterior Deltoids"],
        description: "The standard measure of upper body push strength. Keep specific points of contact on the bench and drive the bar up with control.",
        videoUrl: "https://www.youtube.com/watch?v=SCVCLChPQFY"
    },
    strict_press: {
        standards: { beginner: 0.35, intermediate: 0.7, elite: 1.0 },
        muscles: ["Shoulders", "Triceps", "Core"],
        description: "A pure test of overhead strength. Press the bar from your shoulders to overhead without using your legs for momentum.",
        videoUrl: "https://www.youtube.com/watch?v=XeERb77w298"
    },
    push_press: {
        standards: { beginner: 0.5, intermediate: 0.9, elite: 1.3 },
        muscles: ["Shoulders", "Triceps", "Legs", "Core"],
        description: "Uses a dip-and-drive leg motion to help drive the bar overhead, allowing for heavier loads than a strict press.",
        videoUrl: "https://www.youtube.com/watch?v=IaMcrZSNhkM"
    },
    push_jerk: {
        standards: { beginner: 0.55, intermediate: 1.0, elite: 1.4 },
        muscles: ["Shoulders", "Legs", "Core", "Coordination"],
        description: "Similar to push press but includes a re-dip to catch the bar in a partial squat, allowing for even more weight.",
        videoUrl: "https://www.youtube.com/watch?v=V-MEmygFway"
    },
    split_jerk: {
        standards: { beginner: 0.6, intermediate: 1.1, elite: 1.5 },
        muscles: ["Shoulders", "Legs", "Balance"],
        description: "The most efficient way to get heavy weight overhead. Drive the bar up and split your legs to catch it in a stable position.",
        videoUrl: "https://www.youtube.com/watch?v=Gk7zT93n9C0"
    },
    thruster: {
        standards: { beginner: 0.45, intermediate: 0.85, elite: 1.25 },
        muscles: ["Full Body", "Quadriceps", "Shoulders", "Cardio"],
        description: "A front squat into an overhead press in one fluid movement. Known for its high metabolic demand.",
        videoUrl: "https://www.youtube.com/watch?v=L219LtL15kq"
    },
    cluster: {
        standards: { beginner: 0.5, intermediate: 0.9, elite: 1.3 },
        muscles: ["Full Body", "Legs", "Shoulders"],
        description: "A Clean into a Thruster. The bar starts from the ground for every rep.",
        videoUrl: "https://www.youtube.com/watch?v=I4KzAa_d66M"
    },

    // Olympic Weightlifting
    clean: {
        standards: { beginner: 0.5, intermediate: 1.0, elite: 1.6 },
        muscles: ["Full Body", "Traps", "Hips", "Legs"],
        description: "An explosive lift moving the weight from ground to shoulders in one fluid motion. Requires speed, power, and coordination.",
        videoUrl: "https://www.youtube.com/watch?v=EKRi6jK2t8M"
    },
    power_clean: {
        standards: { beginner: 0.55, intermediate: 1.05, elite: 1.55 },
        muscles: ["Full Body", "Traps", "Hips"],
        description: "Similar to the clean, but the bar is caught with hips above the knees (no full squat).",
        videoUrl: "https://www.youtube.com/watch?v=KwYJTpQ_x5A"
    },
    hang_clean: {
        standards: { beginner: 0.45, intermediate: 0.9, elite: 1.4 },
        muscles: ["Traps", "Hips", "Grip"],
        description: "Starts with the bar hanging above the knee. Emphasizes the second pull and speed under the bar.",
        videoUrl: "https://www.youtube.com/watch?v=0h7I5d_dE6g"
    },
    jerk: {
        standards: { beginner: 0.5, intermediate: 1.0, elite: 1.6 },
        muscles: ["Shoulders", "Triceps", "Legs", "Core"],
        description: "Driving the weight from shoulders to overhead. Focus on a strong dip and an explosive drive to lock out the arms.",
        videoUrl: "https://www.youtube.com/watch?v=Gk7zT93n9C0"
    },
    clean_and_jerk: {
        standards: { beginner: 0.5, intermediate: 1.0, elite: 1.6 },
        muscles: ["Full Body"],
        description: "The complete Olympic lift. Combines the pull of the clean with the overhead drive of the jerk.",
        videoUrl: "https://www.youtube.com/watch?v=8miqQqJsy0s"
    },
    snatch: {
        standards: { beginner: 0.35, intermediate: 0.75, elite: 1.25 },
        muscles: ["Full Body", "Posterior Chain", "Shoulders"],
        description: "The most technical lift. Taking the bar from ground to overhead in one single, rapid motion. Requires immense mobility and speed.",
        videoUrl: "https://www.youtube.com/watch?v=9520DJiFmvE"
    },
    power_snatch: {
        standards: { beginner: 0.3, intermediate: 0.7, elite: 1.15 },
        muscles: ["Full Body", "Hips", "Shoulders"],
        description: "Catching the snatch in a partial squat (hips above knees). Focuses on turnover speed and hip power.",
        videoUrl: "https://www.youtube.com/watch?v=TL8SMp7RwHQ"
    },
    hang_snatch: {
        standards: { beginner: 0.3, intermediate: 0.65, elite: 1.1 },
        muscles: ["Hips", "Traps", "Shoulders"],
        description: "Snatch starting from the hang position. Great for teaching the explosive hip extension.",
        videoUrl: "https://www.youtube.com/watch?v=a8s7J0h3w1Y"
    },
    snatch_balance: {
        standards: { beginner: 0.35, intermediate: 0.75, elite: 1.25 },
        muscles: ["Shoulders", "Legs", "Mobility"],
        description: "A drill to practice the heavy catch position of the snatch. Drop under the bar explosively.",
        videoUrl: "https://www.youtube.com/watch?v=KorS9tC0qF8"
    },

    // Assistance / Other
    sumo_deadlift_high_pull: {
        standards: { beginner: 0.4, intermediate: 0.8, elite: 1.2 },
        muscles: ["Hips", "Traps", "Shoulders"],
        description: "Explosive hip opening followed by a high pull. Mimics the second pull of a clean.",
        videoUrl: "https://www.youtube.com/watch?v=gh54dG_b09Q"
    },
    weighted_pullup: {
        standards: { beginner: 0.1, intermediate: 0.3, elite: 0.6 },
        muscles: ["Lats", "Biceps", "Upper Back"],
        description: "A strict pull-up with added weight (vest, belt, or dumbbell).",
        videoUrl: "https://www.youtube.com/watch?v=HuMQk5NdbH0"
    },
    weighted_dip: {
        standards: { beginner: 0.15, intermediate: 0.4, elite: 0.7 },
        muscles: ["Chest", "Triceps", "Shoulders"],
        description: "Strict ring or bar dip with added weight.",
        videoUrl: "https://www.youtube.com/watch?v=2y4d8WlM2Fi"
    },
    pendlay_row: {
        standards: { beginner: 0.4, intermediate: 0.8, elite: 1.2 },
        muscles: ["Back", "Lats", "Core"],
        description: "A strict barbell row starting from the ground each rep. Keeps the back parallel to the floor.",
        videoUrl: "https://www.youtube.com/watch?v=h4nVK0AdEgM"
    },
    turkish_getup: {
        standards: { beginner: 0.15, intermediate: 0.3, elite: 0.5 },
        muscles: ["Full Body", "Core", "Shoulder Stability"],
        description: "Standing up from a lying position while keeping a weight locked out overhead.",
        videoUrl: "https://www.youtube.com/watch?v=0bWZTZ3XgIw"
    },
    good_morning: {
        standards: { beginner: 0.3, intermediate: 0.6, elite: 0.9 },
        muscles: ["Hamstrings", "Lower Back", "Glutes"],
        description: "A hinge movement with the bar on your back. Strengthens the posterior chain.",
        videoUrl: "https://www.youtube.com/watch?v=dEJ0ftm-CEk"
    }
};

export const SKILL_PROGRESSION = {
    gymnastics: [
        { level: 'Beginner', skills: ['Air Squat', 'Push-up', 'Ring Row', 'Plank Hold'] },
        { level: 'Intermediate', skills: ['Pull-up', 'Handstand Hold', 'Double Unders', 'Toes-to-Bar'] },
        { level: 'Advanced', skills: ['Muscle-up', 'Handstand Walk', 'Pistol Squat', 'Strict HSPU'] }
    ],
    weightlifting_tech: [
        { level: 'Beginner', skills: ['Deadlift Form', 'Front Squat Rack', 'Strict Press'] },
        { level: 'Intermediate', skills: ['Clean', 'Push Press', 'Power Snatch'] },
        { level: 'Advanced', skills: ['Full Snatch', 'Split Jerk', 'Clean & Jerk'] }
    ],
    metcon: [
        { level: 'Beginner', skills: ['Rowing Form', 'Single Unders', 'Box Step-ups'] },
        { level: 'Intermediate', skills: ['Box Jumps', 'Kettlebell Swings', 'Wall Balls'] },
        { level: 'Advanced', skills: ['Bar Muscle-Ups', 'Double Unders (High Vol)', 'Handstand Walk Obstacles'] }
    ]
};
