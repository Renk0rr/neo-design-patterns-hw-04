import { UserProfile } from "./UserProfile";

const chief = new UserProfile("Гупало Іван", "finance", {
  canEditUsers: true,
  canApproveBudget: true,
  canAccessInternalTools: true,
});

const deputy = chief.clone();
deputy.username = "Коваль Максим";
deputy.permissions.canEditUsers = false;

console.log("--- Original Chief ---");
console.log(chief);

console.log("\n--- Cloned Deputy ---");
console.log(deputy);

console.log(`\nOriginal canEditUsers: ${chief.permissions.canEditUsers}`);
console.log(`Deputy canEditUsers: ${deputy.permissions.canEditUsers}`);
