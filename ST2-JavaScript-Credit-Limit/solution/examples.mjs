import { remainingCredits } from "./budget.mjs";

for (const [limit, used] of [[10, 4], [10, 10]]) {
    const example = document.createElement("li");
    try {
        example.textContent = `${used} of ${limit} used: ${remainingCredits(limit, used)} left`;
    } catch (error) {
        example.textContent = `${used} of ${limit} used: ${error.message}`;
    }
    document.querySelector("#results").append(example);
}
