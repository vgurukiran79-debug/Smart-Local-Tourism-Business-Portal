import { Destination, InterestTag } from '../types';

export interface RecommendationPreferences {
  interests: InterestTag[];
  maxBudget: number;
  maxDistanceKm: number;
  durationDays: number;
  destinationType: 'Any' | Destination['destinationType'];
}

export interface ScoredRecommendation {
  destination: Destination;
  matchPercentage: number;
  reasons: string[];
}

export function computeRecommendations(
  destinations: Destination[],
  prefs: RecommendationPreferences
): ScoredRecommendation[] {
  const activeInterests = prefs.interests.length > 0 ? prefs.interests : (['Nature', 'History'] as InterestTag[]);

  const scored = destinations.map((dest) => {
    let score = 38; // Base portal fit score
    const reasons: string[] = [];

    // 1. Interest alignment (up to +38 points)
    const matchedInterests = dest.interests.filter((tag) => activeInterests.includes(tag));
    if (matchedInterests.length > 0) {
      const interestPoints = Math.min(38, Math.round((matchedInterests.length / activeInterests.length) * 38) + 8);
      score += interestPoints;
      reasons.push(`Matches your ${matchedInterests.slice(0, 3).join(', ')} interest${matchedInterests.length > 1 ? 's' : ''}`);
    } else {
      reasons.push(`Offers a refreshing ${dest.category.toLowerCase()} contrast`);
    }

    // 2. Budget fit (up to +12 points)
    if (dest.estimatedBudget <= prefs.maxBudget) {
      score += 12;
      reasons.push(`Fits within your ₹${prefs.maxBudget.toLocaleString('en-IN')} trip budget`);
    } else if (dest.estimatedBudget <= prefs.maxBudget * 1.25) {
      score += 5;
      reasons.push(`Slightly above target budget (est. ₹${dest.estimatedBudget.toLocaleString('en-IN')})`);
    } else {
      score -= 8;
    }

    // 3. Distance fit (up to +8 points)
    if (dest.distanceKm <= prefs.maxDistanceKm) {
      score += 8;
      reasons.push(`Reachable within ${dest.distanceKm} km`);
    } else {
      score -= 5;
    }

    // 4. Duration & destination type (up to +8 points)
    if (dest.recommendedDays <= prefs.durationDays) {
      score += 4;
      reasons.push(`Ideal for a ${prefs.durationDays}-day itinerary`);
    }
    if (prefs.destinationType === 'Any' || dest.destinationType === prefs.destinationType) {
      score += 4;
      if (prefs.destinationType !== 'Any') {
        reasons.push(`Matches your ${prefs.destinationType} setting preference`);
      }
    }

    // Quality bonus
    if (dest.rating >= 4.8) {
      score += 2;
    }

    const clamped = Math.max(52, Math.min(98, Math.round(score)));
    return {
      destination: dest,
      matchPercentage: clamped,
      reasons: reasons.slice(0, 3),
    };
  });

  return scored.sort((a, b) => b.matchPercentage - a.matchPercentage);
}
