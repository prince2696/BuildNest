using Microsoft.AspNetCore.Mvc;
using System;
using System.Collections.Generic;

namespace BuildNest.Api.Controllers;

[ApiController]
[Route("api/projects")]
public class ProjectsController(ProjectStore store) : ControllerBase
{
	[HttpGet]
	public List<Project> GetAll() => store.All();

	[HttpPost]
	public ActionResult<Project> Add(Project project)
	{
		project.Id = Guid.Empty;
		store.Save(project);
		return Created($"/api/projects/{project.Id}", project);
	}

	[HttpPut("{id:guid}")]
	public ActionResult<Project> Edit(Guid id, Project project)
	{
		if (!store.All().Any(p => p.Id == id)) return NotFound();
		project.Id = id;
		store.Save(project);
		return project;
	}

	[HttpGet("/api/options")]
	public object Options() => new { Project.Categories, Project.Statuses };
}
