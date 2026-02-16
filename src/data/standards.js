export const STRENGTH_STANDARDS = {
    // Powerlifting / Basic Strength
    deadlift: {
        standards: { beginner: 1.0, intermediate: 1.75, elite: 2.70 },
        muscles: ["Hamstrings", "Glutes", "Lower Back", "Core"],
        description: "The king of lifts. A compound movement that targets the entire posterior chain. Keep a neutral spine, engage your lats, and drive through the heels to stand tall."
    },
    back_squat: {
        standards: { beginner: 0.75, intermediate: 1.5, elite: 2.25 },
        muscles: ["Quadriceps", "Glutes", "Hamstrings", "Core"],
        description: "The primary lower-body strength builder. Place the bar on your upper back, keep your chest up, and descend until your hips are below your knees."
    },
    front_squat: {
        standards: { beginner: 0.6, intermediate: 1.2, elite: 1.8 },
        muscles: ["Quadriceps", "Core", "Upper Back"],
        description: "Focuses heavily on the quads and core stability. Keep your elbows high to maintain the rack position throughout the movement."
    },
    bench_press: {
        standards: { beginner: 0.5, intermediate: 1.0, elite: 1.5 },
        muscles: ["Pectorals", "Triceps", "Anterior Deltoids"],
        description: "The standard measure of upper body push strength. Keep specific points of contact on the bench and drive the bar up with control."
    },
    strict_press: {
        standards: { beginner: 0.35, intermediate: 0.7, elite: 1.0 },
        muscles: ["Shoulders", "Triceps", "Core"],
        description: "A pure test of overhead strength. Press the bar from your shoulders to overhead without using your legs for momentum."
    },
    push_press: {
        standards: { beginner: 0.5, intermediate: 0.9, elite: 1.3 },
        muscles: ["Shoulders", "Triceps", "Legs", "Core"],
        description: "Uses a dip-and-drive leg motion to help drive the bar overhead, allowing for heavier loads than a strict press."
    },

    // Olympic Weightlifting
    clean: {
        standards: { beginner: 0.5, intermediate: 1.0, elite: 1.6 },
        muscles: ["Full Body", "Traps", "Hips", "Legs"],
        description: "An explosive lift moving the weight from ground to shoulders in one fluid motion. Requires speed, power, and coordination."
    },
    jerk: {
        standards: { beginner: 0.5, intermediate: 1.0, elite: 1.6 },
        muscles: ["Shoulders", "Triceps", "Legs", "Core"],
        description: "Driving the weight from shoulders to overhead. Focus on a strong dip and an explosive drive to lock out the arms."
    },
    clean_and_jerk: {
        standards: { beginner: 0.5, intermediate: 1.0, elite: 1.6 },
        muscles: ["Full Body"],
        description: "The complete Olympic lift. Combines the pull of the clean with the overhead drive of the jerk."
    },
    snatch: {
        standards: { beginner: 0.35, intermediate: 0.75, elite: 1.25 },
        muscles: ["Full Body", "Posterior Chain", "Shoulders"],
        description: "The most technical lift. Taking the bar from ground to overhead in one single, rapid motion. Requires immense mobility and speed."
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
