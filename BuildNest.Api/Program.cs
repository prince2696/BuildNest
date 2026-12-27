using BuildNest.Api;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddSingleton<ProjectStore>();
builder.Services.AddValidation();
var app = builder.Build();

app.MapGet("/api/options", () => new { Project.Categories, Project.Statuses });
app.MapGet("/api/projects", (ProjectStore store) => store.All());
app.MapPost("/api/projects", (Project project, ProjectStore store) =>
{
    store.Save(project);
    return Results.Ok(project);
});
app.Run();
