import { STRENGTH_STANDARDS } from '../data/standards';

export const getRecommendations = (state) => {
    const { profile, history } = state;
    const recommendations = [];

    // --- 0. Profile Check ---
    if (!profile.weight || !profile.height) {
        return {
            primary: {
                title: "Complete Your Profile",
                description: "We need your weight and height to generate accurate strength standards.",
                action: "/profile"
            },
            insights: []
        };
    }

    const bodyWeight = parseFloat(profile.weight);

    // --- Helper Functions ---
    const getMax = (exerciseId) => {
        const lifts = history.filter(h => h.exerciseId === exerciseId);
        if (lifts.length === 0) return 0;
        return Math.max(...lifts.map(h => parseFloat(h.weight)));
    };

    const getLastLogDate = (exerciseId) => {
        const lifts = history.filter(h => h.exerciseId === exerciseId);
        if (lifts.length === 0) return null;
        // Assume sorted or find max date
        lifts.sort((a, b) => new Date(b.date) - new Date(a.date));
        return new Date(lifts[0].date);
    };

    // --- Data gathering ---
    const deadlift = getMax('deadlift');
    const backSquat = getMax('back_squat');
    const frontSquat = getMax('front_squat');
    const strictPress = getMax('strict_press');
    const pushPress = getMax('push_press');
    const clean = getMax('clean');
    const snatch = getMax('snatch');

    // --- 1. Foundation Strength (Prioritized) ---
    if (deadlift === 0) {
        recommendations.push({
            type: 'foundation',
            title: "Establish a Baseline: Deadlift",
            description: "The deadlift is foundational. Log your 1RM to unlock more insights.",
            action: "/tracker"
        });
    } else if (backSquat === 0) {
        recommendations.push({
            type: 'foundation',
            title: "Establish a Baseline: Back Squat",
            description: "Leg strength is key. Log a heavy Back Squat.",
            action: "/tracker"
        });
    }

    // --- 2. Correlations & Gaps (Ratios) ---
    // Rule: Back Squat should be ~80% of Deadlift
    if (backSquat > 0 && deadlift > 0) {
        const ratio = backSquat / deadlift;
        if (ratio < 0.7) {
            recommendations.push({
                type: 'gap',
                title: "Imbalance: Squat Strength",
                description: `Your Back Squat is only ${(ratio * 100).toFixed(0)}% of your Deadlift (Target: ~80%). Focus on leg drive.`,
                action: "/tracker"
            });
        }
    }

    // Rule: Front Squat should be ~85% of Back Squat
    if (frontSquat > 0 && backSquat > 0) {
        const ratio = frontSquat / backSquat;
        if (ratio < 0.75) {
            recommendations.push({
                type: 'gap',
                title: "Imbalance: Front Squat",
                description: `Your Front Squat is lagging behind your Back Squat (${(ratio * 100).toFixed(0)}%). Work on core and quad strength.`,
                action: "/tracker"
            });
        }
    }

    // Rule: Strict Press should be ~70% of Push Press
    if (strictPress > 0 && pushPress > 0) {
        const ratio = strictPress / pushPress;
        if (ratio > 0.85) {
            recommendations.push({
                type: 'gap',
                title: "Efficiency: Push Press",
                description: "Your Push Press is very close to your Strict Press. You might need to work on your dip-and-drive technique.",
                action: "/tracker"
            });
        }
    }

    // --- 3. Consistency / Stagnation Checks ---
    const checkStagnation = (id, name) => {
        if (getMax(id) > 0) {
            const lastDate = getLastLogDate(id);
            const daysSince = lastDate ? Math.floor((new Date() - lastDate) / (1000 * 60 * 60 * 24)) : 0;
            if (daysSince > 30) {
                recommendations.push({
                    type: 'consistency',
                    title: `Re-test ${name}`,
                    description: `It's been ${daysSince} days since you logged ${name}. Time to see if you've improved!`,
                    action: "/tracker"
                });
            }
        }
    };

    checkStagnation('deadlift', 'Deadlift');
    checkStagnation('back_squat', 'Back Squat');
    checkStagnation('strict_press', 'Press');

    // --- 4. Strength Standards ---
    const dlRatio = deadlift / bodyWeight;
    if (deadlift > 0 && dlRatio < 1.5) {
        recommendations.push({
            type: 'strength',
            title: "Strength Goal: 1.5x BW Deadlift",
            description: `Current: ${dlRatio.toFixed(2)}x BW. Getting this to 1.5x is a great milestone.`,
            action: "/tracker"
        });
    }

    // --- Fallback ---
    if (recommendations.length === 0) {
        recommendations.push({
            type: 'general',
            title: "Keep it up!",
            description: "Your stats look balanced. Try exploring new custom exercises or gymnastics skills.",
            action: "/tracker"
        });
    }

    // Sort: Foundation > Gap > Consistency > Strength
    const priority = { foundation: 0, gap: 1, consistency: 2, strength: 3, general: 4 };
    recommendations.sort((a, b) => priority[a.type] - priority[b.type]);

    return {
        primary: recommendations[0],
        insights: recommendations.slice(1)
    };
};
