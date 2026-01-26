using Microsoft.AspNetCore.Mvc;
using ReactAppServer.Server.DTO;

namespace ReactAppServer.Server.Controllers;

[ApiController]
[Route("api/[controller]")]
public class WeatherController : ControllerBase
{
  private static readonly string[] Summaries =
  [
      "Freezing", "Bracing", "Chilly", "Cool", "Mild", "Warm", "Balmy", "Hot", "Sweltering", "Scorching"
  ];

  [HttpPost("[action]")]
  public IEnumerable<WeatherForecast> QueryForecast()
  {
    return Enumerable.Range(1, 5).Select(index => new WeatherForecast
    {
      Date = DateOnly.FromDateTime(DateTime.Now.AddDays(index)),
      TemperatureC = Random.Shared.Next(-20, 55),
      Summary = Summaries[Random.Shared.Next(Summaries.Length)]
    })
    .ToArray();
  }

  [HttpPost("[action]")]
  public async IAsyncEnumerable<WeatherForecast> QueryForecastSSE()
  {
    foreach (var index in Enumerable.Range(1, 5))
    {
      await Task.Delay(500);

      yield return new WeatherForecast
      {
        Date = DateOnly.FromDateTime(DateTime.Now.AddDays(index)),
        TemperatureC = Random.Shared.Next(-20, 55),
        Summary = Summaries[Random.Shared.Next(Summaries.Length)]
      };
    }
  }
}
