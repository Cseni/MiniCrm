using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using MiniCrm.Api.Data;
using MiniCrm.Api.Models;

namespace MiniCrm.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class RequestsController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public RequestsController(ApplicationDbContext context)
        {
            _context = context;
        }

        // GET: api/requests
        [HttpGet]
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Request>>> GetRequests(
            string? search,
            string? status)
        {
            var query = _context.Requests.AsQueryable();

            // Поиск по имени
            if (!string.IsNullOrWhiteSpace(search))
            {
                query = query.Where(r =>
                    r.ClientName.ToLower().Contains(search.ToLower()));
            }

            // Фильтр по статусу
            if (!string.IsNullOrWhiteSpace(status))
            {
                query = query.Where(r => r.Status == status);
            }

            // Сортировка по дате создания
            query = query.OrderByDescending(r => r.CreatedAt);

            return await query.ToListAsync();
        }

        // GET: api/requests/5
        [HttpGet("{id}")]
        public async Task<ActionResult<Request>> GetRequest(int id)
        {
            var request = await _context.Requests.FindAsync(id);

            if (request == null)
            {
                return NotFound();
            }

            return request;
        }

        // POST: api/requests
        [HttpPost]
        public async Task<ActionResult<Request>> CreateRequest(Request request)
        {
            _context.Requests.Add(request);

            await _context.SaveChangesAsync();

            return CreatedAtAction(
                nameof(GetRequest),
                new { id = request.Id },
                request);
        }

        // PUT: api/requests/5
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateRequest(int id, Request updatedRequest)
        {
            if (id != updatedRequest.Id)
            {
                return BadRequest();
            }

            _context.Entry(updatedRequest).State = EntityState.Modified;

            await _context.SaveChangesAsync();

            return NoContent();
        }

        // DELETE: api/requests/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteRequest(int id)
        {
            var request = await _context.Requests.FindAsync(id);

            if (request == null)
            {
                return NotFound();
            }

            _context.Requests.Remove(request);

            await _context.SaveChangesAsync();

            return NoContent();
        }
    }
}