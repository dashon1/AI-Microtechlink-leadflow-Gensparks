const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function main() {
  console.log('Checking database...\n');
  
  const leads = await prisma.lead.findMany({
    orderBy: { createdAt: 'desc' },
    take: 5,
    include: {
      reports: true,
      executions: true
    }
  });
  
  console.log(`Total leads found: ${leads.length}\n`);
  
  leads.forEach((lead, index) => {
    console.log(`\n--- Lead ${index + 1} ---`);
    console.log(`ID: ${lead.id}`);
    console.log(`Name: ${lead.firstName} ${lead.lastName}`);
    console.log(`Email: ${lead.email}`);
    console.log(`Prompt: ${lead.prompt?.substring(0, 100) || 'N/A'}`);
    console.log(`Created: ${lead.createdAt}`);
    console.log(`Reports: ${lead.reports.length}`);
    console.log(`Executions: ${lead.executions.length}`);
    
    if (lead.executions.length > 0) {
      lead.executions.forEach(exec => {
        console.log(`  - Execution ${exec.id}: ${exec.status}${exec.error ? ` (${exec.error})` : ''}`);
      });
    }
  });
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
