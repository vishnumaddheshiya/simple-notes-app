export default function TemplateSelector({ onSelectTemplate }) {
  const templates = {
    meeting: {
      name: '📋 Meeting Notes',
      title: 'Meeting - [Date]',
      content: `Attendees: 

Agenda:
• 

Discussion:
• 

Action Items:
• 

Next Meeting: `
    },
    dailyplan: {
      name: '📅 Daily Plan',
      title: 'Daily Plan - [Date]',
      content: `Priority Today:
• 

Tasks:
☐ 
☐ 
☐ 

Notes:

Tomorrow's Focus:
• `
    },
    ideas: {
      name: '💡 Brainstorm Ideas',
      title: 'Ideas - [Date]',
      content: `Problem/Challenge:

Potential Solutions:
• 
• 
• 

Pros & Cons:

Best Approach:

Next Steps:
• `
    },
    project: {
      name: '🚀 Project Overview',
      title: '[Project Name] - Project Overview',
      content: `Project: 

Objective:

Timeline:
Start Date: 
End Date: 

Key Deliverables:
• 
• 

Team Members:

Status:

Notes:`
    },
    review: {
      name: '📊 Performance Review',
      title: 'Performance Review - [Name]',
      content: `Employee: 

Strengths:
• 
• 

Areas for Improvement:
• 
• 

Goals for Next Period:
• 

Overall Rating:

Comments:`
    },
    learning: {
      name: '📚 Learning Notes',
      title: '[Topic] - Learning Notes',
      content: `Key Concepts:
• 
• 

Definitions:

Examples:

Questions to Explore:
• 

Resources:
• 

Summary:
`
    }
  }

  return (
    <div className="space-y-3">
      <label className="block text-sm font-bold text-gray-700">💭 Use a Template</label>
      <div className="grid grid-cols-2 gap-2">
        {Object.entries(templates).map(([key, template]) => (
          <button
            key={key}
            type="button"
            onClick={() => onSelectTemplate(template)}
            className="p-3 bg-gradient-to-br from-blue-50 to-purple-50 hover:from-blue-100 hover:to-purple-100 rounded-lg border-2 border-gray-200 hover:border-blue-400 transition text-left font-semibold text-sm"
          >
            {template.name}
          </button>
        ))}
      </div>
    </div>
  )
}
