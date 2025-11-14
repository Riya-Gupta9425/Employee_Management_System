const employees = [
  {
    id: 1,
    firstName: "Aarav",
    email: "e@e.com",
    password: "123",
    tasks: [
      {
        taskTitle: "Prepare Weekly Report",
        taskDescription: "Compile weekly sales and performance data for management.",
        taskDate: "2025-11-08",
        category: "Reporting",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        taskTitle: "Client Follow-up Calls",
        taskDescription: "Reach out to 10 clients for feedback on recent service delivery.",
        taskDate: "2025-11-06",
        category: "Communication",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        taskTitle: "Team Meeting Notes",
        taskDescription: "Summarize and distribute key points from this week's team meeting.",
        taskDate: "2025-11-05",
        category: "Documentation",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      }
    ],
    taskCounts: {
      active: 1,
      completed: 1,
      failed: 1,
      newTask: 1
    }
  },
  {
    id: 2,
    firstName: "Diya",
    email: "employee2@example.com",
    password: "123",
    tasks: [
      {
        taskTitle: "Website Bug Fixes",
        taskDescription: "Resolve reported UI and navigation issues on company website.",
        taskDate: "2025-11-07",
        category: "Development",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        taskTitle: "Deploy App Update",
        taskDescription: "Deploy version 1.2.3 of the company app to production.",
        taskDate: "2025-11-04",
        category: "DevOps",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        taskTitle: "Code Review",
        taskDescription: "Review pull requests from the frontend development team.",
        taskDate: "2025-11-06",
        category: "Code Review",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      },
      {
        taskTitle: "Create API Documentation",
        taskDescription: "Update internal documentation for new API endpoints.",
        taskDate: "2025-11-09",
        category: "Documentation",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      }
    ],
    taskCounts: {
      active: 2,
      completed: 1,
      failed: 1,
      newTask: 2
    }
  },
  {
    id: 3,
    firstName: "Rohan",
    email: "employee3@example.com",
    password: "123",
    tasks: [
      {
        taskTitle: "Inventory Check",
        taskDescription: "Perform a full warehouse inventory review and update counts.",
        taskDate: "2025-11-10",
        category: "Operations",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        taskTitle: "Supplier Meeting",
        taskDescription: "Meet with supplier to negotiate delivery timelines.",
        taskDate: "2025-11-05",
        category: "Meetings",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        taskTitle: "Quality Audit",
        taskDescription: "Conduct an internal audit of production quality standards.",
        taskDate: "2025-11-06",
        category: "Quality Control",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      },
      {
        taskTitle: "Machine Maintenance",
        taskDescription: "Oversee scheduled maintenance of machinery in Plant B.",
        taskDate: "2025-11-08",
        category: "Maintenance",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      }
    ],
    taskCounts: {
      active: 2,
      completed: 1,
      failed: 1,
      newTask: 6
    }
  },
  {
    id: 4,
    firstName: "Meera",
    email: "employee4@example.com",
    password: "123",
    tasks: [
      {
        taskTitle: "Design New Brochure",
        taskDescription: "Create design concepts for the upcoming marketing brochure.",
        taskDate: "2025-11-09",
        category: "Design",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        taskTitle: "Social Media Strategy",
        taskDescription: "Plan next month’s social media content calendar.",
        taskDate: "2025-11-06",
        category: "Marketing",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        taskTitle: "Product Launch Assets",
        taskDescription: "Prepare promotional assets for the product launch event.",
        taskDate: "2025-11-07",
        category: "Marketing",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      },
      {
        taskTitle: "Brand Guidelines Update",
        taskDescription: "Revise company brand guidelines with new color scheme.",
        taskDate: "2025-11-10",
        category: "Branding",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        taskTitle: "Client Presentation",
        taskDescription: "Prepare and deliver design presentation to key clients.",
        taskDate: "2025-11-08",
        category: "Presentations",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      }
    ],
    taskCounts: {
      active: 2,
      completed: 2,
      failed: 1,
      newTask: 8
    }
  },
  {
    id: 5,
    firstName: "Kabir",
    email: "employee5@example.com",
    password: "123",
    tasks: [
      {
        taskTitle: "Customer Support Tickets",
        taskDescription: "Resolve pending customer support requests in queue.",
        taskDate: "2025-11-07",
        category: "Support",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        taskTitle: "Training New Hires",
        taskDescription: "Conduct onboarding sessions for newly joined employees.",
        taskDate: "2025-11-09",
        category: "Training",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        taskTitle: "Customer Feedback Report",
        taskDescription: "Compile and summarize customer feedback from Q3.",
        taskDate: "2025-11-05",
        category: "Analytics",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        taskTitle: "Escalated Issues Review",
        taskDescription: "Review and address escalated customer complaints.",
        taskDate: "2025-11-06",
        category: "Support",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      },
      {
        taskTitle: "Customer Retention Plan",
        taskDescription: "Develop strategies to improve customer retention rates.",
        taskDate: "2025-11-10",
        category: "Strategy",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      }
    ],
    taskCounts: {
      active: 3,
      completed: 1,
      failed: 1,
      newTask: 2
    }
  }
];

  const admin=[
  {
    "id": 1,
    "email": "admin@example.com",
    "password": "123",
    
  }
];
export const setLocalStorage=()=>{
    localStorage.setItem("employees",JSON.stringify(employees));
    localStorage.setItem("admin",JSON.stringify(admin));
}
export const getLocalStorage=()=>{
  const employees= JSON.parse(localStorage.getItem("employees"));
  const admin= JSON.parse(localStorage.getItem("admin"));
    
   return{employees,admin};
}