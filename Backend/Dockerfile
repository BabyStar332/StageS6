# =========================
# BUILD STAGE
# =========================
FROM eclipse-temurin:17-jdk-alpine AS build

WORKDIR /app

# Copier Gradle wrapper
COPY gradlew .
COPY gradle gradle
COPY build.gradle .
COPY settings.gradle .

# IMPORTANT: permissions
RUN chmod +x gradlew

# Copier source
COPY src ./src

# Build (IMPORTANT: ne pas utiliser Gradle 9)
RUN ./gradlew clean bootJar -x test --no-daemon


# =========================
# RUNTIME STAGE
# =========================
FROM eclipse-temurin:17-jre-alpine

WORKDIR /app

COPY --from=build /app/build/libs/*.jar app.jar

# sécurité
RUN addgroup -S appgroup && adduser -S appuser -G appgroup && \
    chown -R appuser:appgroup /app

USER appuser

EXPOSE 8080

# health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=10s --retries=3 \
  CMD wget --quiet --tries=1 --spider http://localhost:8080/api/actuator/health || exit 1

ENTRYPOINT ["java", "-jar", "app.jar"]