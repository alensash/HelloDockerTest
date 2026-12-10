var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();


//app.UsePathBase("/myapp");

// Serve the React static files
app.UseDefaultFiles(); // Looks for index.html
app.UseStaticFiles();

app.UseRouting();

// A simple API endpoint to prove the backend works
app.MapGet("/api/hello", () => "Hello from the C# Backend!!!");

// Fallback for React Router (if you add client-side routing later)
app.MapFallbackToFile("index.html");

app.Run();