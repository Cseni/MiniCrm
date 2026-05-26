FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
WORKDIR /src

COPY ["MiniCrm.Api.csproj", "./"]
RUN dotnet restore "MiniCrm.Api.csproj"

COPY . .
RUN dotnet publish "MiniCrm.Api.csproj" -c Release -o /app/publish

FROM mcr.microsoft.com/dotnet/aspnet:8.0
WORKDIR /app

COPY --from=build /app/publish .

EXPOSE 8080

ENTRYPOINT ["dotnet", "MiniCrm.Api.dll"]