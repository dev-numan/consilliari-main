import prisma from "../src/lib/prisma.js";

async function main() {
  await prisma.plan.createMany({
    data: [
      {
        name: "Free",
        type: "Free",
        chatCount: 10,
        salaryNegotationStrategy: false,
        careerRoadmapGeneration: false,
        resumeStrengthWeakness: false,
        updateProfile: false,
      },
      {
        name: "Career Optimizer",
        type: "Monthly",
        chatCount: 100,
        salaryNegotationStrategy: true,
        careerRoadmapGeneration: true,
        resumeStrengthWeakness: true,
        updateProfile: true,
        stripeProductId: "prod_Sed0AX525mtq7I",
        stripePriceId: "price_1RjJk1FfdnDpHKBh5kdgZCuS",
      },
      {
        name: "Career Optimizer Yearly",
        type: "Yearly",
        chatCount: 12000,
        salaryNegotationStrategy: true,
        careerRoadmapGeneration: true,
        resumeStrengthWeakness: true,
        updateProfile: true,
        stripeProductId: "prod_Sed0AX525mtq7I",
        stripePriceId: "price_1RjJk1FfdnDpHKBhRyA0MXXf",
      },
    ],
  });
  console.log("Seeded plans");
}

main().catch((e) => {
  console.error("stripe seed error", e);
  process.exit(1);
});
