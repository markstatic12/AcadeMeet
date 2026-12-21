# Build stage
FROM maven:3.9.11-eclipse-temurin-17-alpine AS build
WORKDIR /app
COPY pom.xml .
RUN mvn dependency:go-offline -B
COPY src ./src
RUN mvn clean package -DskipTests -B

# Runtime stage
FROM eclipse-temurin:17-jre-alpine
WORKDIR /app
COPY --from=build /app/target/academeet-*.jar app.jar
EXPOSE 80
ENTRYPOINT ["sh", "-c", "java -Dserver.port=${PORT:-80} -jar app.jar"]
