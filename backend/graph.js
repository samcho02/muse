function jaccard(setA, setB) {
  const intersection = setA.filter((x) => setB.includes(x));
  const union = new Set([...setA, ...setB]);
  return {
    score: intersection.length / union.size,
    common: intersection,
  };
}

function computeSimilarities(userId, users) {
  const currentUser = users.find((u) => u.id === userId);
  if (!currentUser) return [];

  const results = [];

  users.forEach((user) => {
    if (user.id === userId) return;

    const { score, common } = jaccard(currentUser.activities, user.activities);

    results.push({
      userId: user.id,
      similarity: score,
      commonActivities: common,
    });
  });

  return results.sort((a, b) => b.similarity - a.similarity);
}

module.exports = { computeSimilarities };
