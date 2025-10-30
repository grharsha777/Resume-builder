import plotly.graph_objects as go
import plotly.express as px
import json

# Parse the JSON data provided
data = {
  "nodes": [
    {"id": "input", "label": "INPUT SOURCES", "category": "input", "x": 400, "y": 50},
    {"id": "linkedin", "label": "LinkedIn Import", "category": "input", "x": 100, "y": 150},
    {"id": "pdf", "label": "PDF Parser", "category": "input", "x": 250, "y": 150},
    {"id": "manual", "label": "Manual Entry", "category": "input", "x": 400, "y": 150},
    {"id": "job", "label": "Job Description", "category": "input", "x": 550, "y": 150},
    {"id": "ai", "label": "AI PROCESSING", "category": "ai", "x": 400, "y": 300},
    {"id": "optimize", "label": "Resume Optimization", "category": "ai", "x": 150, "y": 400},
    {"id": "keywords", "label": "Keyword Matching", "category": "ai", "x": 300, "y": 400},
    {"id": "ats", "label": "ATS Scoring", "category": "ai", "x": 450, "y": 400},
    {"id": "enhance", "label": "Content Enhancement", "category": "ai", "x": 600, "y": 400},
    {"id": "design", "label": "DESIGN ENGINE", "category": "design", "x": 400, "y": 550},
    {"id": "templates", "label": "Template Selection", "category": "design", "x": 150, "y": 650},
    {"id": "themes", "label": "Theme Customization", "category": "design", "x": 300, "y": 650},
    {"id": "layout", "label": "Layout Optimization", "category": "design", "x": 450, "y": 650},
    {"id": "brand", "label": "Brand Personalization", "category": "design", "x": 600, "y": 650},
    {"id": "output", "label": "OUTPUT GENERATION", "category": "output", "x": 400, "y": 800},
    {"id": "pdf_out", "label": "PDF Export", "category": "output", "x": 150, "y": 900},
    {"id": "word", "label": "Word Export", "category": "output", "x": 300, "y": 900},
    {"id": "html", "label": "HTML Export", "category": "output", "x": 450, "y": 900},
    {"id": "mobile", "label": "Mobile View", "category": "output", "x": 600, "y": 900},
    {"id": "advanced", "label": "ADVANCED FEATURES", "category": "advanced", "x": 750, "y": 550},
    {"id": "collab", "label": "Real-time Collaboration", "category": "advanced", "x": 750, "y": 650},
    {"id": "version", "label": "Version Control", "category": "advanced", "x": 750, "y": 720},
    {"id": "analytics", "label": "Analytics Dashboard", "category": "advanced", "x": 750, "y": 790},
    {"id": "export", "label": "Export Management", "category": "advanced", "x": 750, "y": 860}
  ],
  "connections": [
    {"from": "input", "to": "linkedin"},
    {"from": "input", "to": "pdf"},
    {"from": "input", "to": "manual"},
    {"from": "input", "to": "job"},
    {"from": "linkedin", "to": "ai"},
    {"from": "pdf", "to": "ai"},
    {"from": "manual", "to": "ai"},
    {"from": "job", "to": "ai"},
    {"from": "ai", "to": "optimize"},
    {"from": "ai", "to": "keywords"},
    {"from": "ai", "to": "ats"},
    {"from": "ai", "to": "enhance"},
    {"from": "optimize", "to": "design"},
    {"from": "keywords", "to": "design"},
    {"from": "ats", "to": "design"},
    {"from": "enhance", "to": "design"},
    {"from": "design", "to": "templates"},
    {"from": "design", "to": "themes"},
    {"from": "design", "to": "layout"},
    {"from": "design", "to": "brand"},
    {"from": "templates", "to": "output"},
    {"from": "themes", "to": "output"},
    {"from": "layout", "to": "output"},
    {"from": "brand", "to": "output"},
    {"from": "output", "to": "pdf_out"},
    {"from": "output", "to": "word"},
    {"from": "output", "to": "html"},
    {"from": "output", "to": "mobile"},
    {"from": "design", "to": "advanced"},
    {"from": "advanced", "to": "collab"},
    {"from": "advanced", "to": "version"},
    {"from": "advanced", "to": "analytics"},
    {"from": "advanced", "to": "export"}
  ]
}

# Create node lookup for easy access
node_lookup = {node["id"]: node for node in data["nodes"]}

# Define colors for each category
color_map = {
    "input": "#1FB8CD",      # Strong cyan
    "ai": "#DB4545",         # Bright red
    "design": "#2E8B57",     # Sea green
    "output": "#5D878F",     # Cyan
    "advanced": "#D2BA4C"    # Moderate yellow
}

# Create edge traces
edge_x = []
edge_y = []
for connection in data["connections"]:
    from_node = node_lookup[connection["from"]]
    to_node = node_lookup[connection["to"]]
    
    edge_x.extend([from_node["x"], to_node["x"], None])
    edge_y.extend([from_node["y"], to_node["y"], None])

edge_trace = go.Scatter(x=edge_x, y=edge_y,
                       line=dict(width=2, color='#888'),
                       hoverinfo='none',
                       mode='lines')

# Create node traces for each category
node_traces = []
for category, color in color_map.items():
    category_nodes = [node for node in data["nodes"] if node["category"] == category]
    
    node_x = [node["x"] for node in category_nodes]
    node_y = [node["y"] for node in category_nodes]
    node_text = [node["label"][:15] for node in category_nodes]  # Limit to 15 chars
    
    # Determine node size based on if it's a main category header
    node_sizes = []
    for node in category_nodes:
        if node["label"] in ["INPUT SOURCES", "AI PROCESSING", "DESIGN ENGINE", "OUTPUT GENERATION", "ADVANCED FEATURES"]:
            node_sizes.append(25)
        else:
            node_sizes.append(15)
    
    node_trace = go.Scatter(x=node_x, y=node_y,
                           mode='markers+text',
                           hoverinfo='text',
                           text=node_text,
                           textposition="middle center",
                           textfont=dict(size=10, color='white'),
                           marker=dict(size=node_sizes,
                                     color=color,
                                     line=dict(width=2, color='white')),
                           name=category.upper())
    node_traces.append(node_trace)

# Create the figure
fig = go.Figure(data=[edge_trace] + node_traces)

fig.update_layout(
    title="Resume Builder Architecture",
    showlegend=True,
    legend=dict(orientation='h', yanchor='bottom', y=1.05, xanchor='center', x=0.5),
    hovermode='closest',
    xaxis=dict(showgrid=False, zeroline=False, showticklabels=False),
    yaxis=dict(showgrid=False, zeroline=False, showticklabels=False),
    plot_bgcolor='white'
)

# Save the chart
fig.write_image("resume_builder_architecture.png")
fig.write_image("resume_builder_architecture.svg", format="svg")
print("Chart saved as resume_builder_architecture.png and resume_builder_architecture.svg")