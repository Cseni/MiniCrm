using System.ComponentModel.DataAnnotations;

namespace MiniCrm.Api.Models
{
    public class Request
    {
        public int Id { get; set; }

        [Required]
        [MaxLength(100)]
        public string ClientName { get; set; } = string.Empty;

        [Required]
        [Phone]
        public string Phone { get; set; } = string.Empty;

        [MaxLength(500)]
        public string Comment { get; set; } = string.Empty;

        [Required]
        public string Status { get; set; } = "New";

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    }
}