using System.ComponentModel.DataAnnotations;
using System.Text.Json;

namespace BuildNest.Api;

public class Project
{
    public Guid Id { get; set; }
    [Required] public string Name { get; set; } = "";
    [Required] public string Client { get; set; } = "";
    public string? Phone { get; set; }
    [Required] public string Category { get; set; } = "";
    public string Status { get; set; } = "Enquiry";
    [Range(0, 1e9)] public decimal Amount { get; set; }
    [Range(0, 1e9)] public decimal Received { get; set; }
    public string? Notes { get; set; }

    public static readonly string[] Categories =
        ["Builder supplies", "PVC doors and windows", "Aluminium doors and windows",
         "Wooden furniture", "Plywood", "Interior decor"];
    public static readonly string[] Statuses = ["Enquiry", "Quoted", "In progress", "Completed"];
}

// Saves projects to projects.json. Replace with a database later.
public class ProjectStore(IWebHostEnvironment env)
{
    private readonly string _path = Path.Combine(env.ContentRootPath, "projects.json");
    private readonly Lock _lock = new();

    public List<Project> All()
    {
        lock (_lock)
            return File.Exists(_path)
                ? JsonSerializer.Deserialize<List<Project>>(File.ReadAllText(_path)) ?? []
                : [];
    }

    public void Save(Project p)
    {
        lock (_lock)
        {
            var list = All();
            if (p.Id == Guid.Empty) p.Id = Guid.NewGuid();
            var i = list.FindIndex(x => x.Id == p.Id);
            if (i < 0) list.Add(p); else list[i] = p;
            File.WriteAllText(_path, JsonSerializer.Serialize(list));
        }
    }
}
