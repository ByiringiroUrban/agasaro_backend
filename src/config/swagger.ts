import swaggerJsdoc from "swagger-jsdoc";
import path from "node:path";
import { env } from "./env";

export const swaggerSpec = swaggerJsdoc({
  definition: {
    openapi: "3.0.3",
    info: {
      title: "Agasaro Magasin Backend API",
      version: "1.0.0",
      description: "Scalable backend API with TypeScript, Prisma, PostgreSQL, and JWT auth"
    },
    servers: [
      {
        url: env.SWAGGER_SERVER_URL,
        description: "Current environment"
      }
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT"
        }
      },
      schemas: {
        RegisterInput: {
          type: "object",
          required: ["name", "email", "password"],
          properties: {
            name: { type: "string", example: "John Doe" },
            email: { type: "string", format: "email", example: "john@domain.com" },
            password: { type: "string", minLength: 8, example: "StrongPass123" }
          }
        },
        LoginInput: {
          type: "object",
          required: ["email", "password"],
          properties: {
            email: { type: "string", format: "email", example: "john@domain.com" },
            password: { type: "string", example: "StrongPass123" }
          }
        },
        User: {
          type: "object",
          properties: {
            id: { type: "string" },
            name: { type: "string" },
            email: { type: "string", format: "email" },
            role: { type: "string", enum: ["SUPER_ADMIN", "EDITOR", "AUTHOR"] },
            bio: { type: "string", nullable: true },
            profile_picture: { type: "string", nullable: true },
            social_links: { type: "object", nullable: true },
            created_at: { type: "string", format: "date-time" },
            updated_at: { type: "string", format: "date-time" }
          }
        },
        CreateUserInput: {
          type: "object",
          required: ["name", "email", "password"],
          properties: {
            name: { type: "string" },
            email: { type: "string", format: "email" },
            password: { type: "string", minLength: 8 },
            role: { type: "string", enum: ["SUPER_ADMIN", "EDITOR", "AUTHOR"] },
            bio: { type: "string" },
            profile_picture: { type: "string", format: "uri" },
            social_links: { type: "object" }
          }
        },
        UpdateUserInput: {
          type: "object",
          properties: {
            name: { type: "string" },
            email: { type: "string", format: "email" },
            password: { type: "string", minLength: 8 },
            role: { type: "string", enum: ["SUPER_ADMIN", "EDITOR", "AUTHOR"] },
            bio: { type: "string", nullable: true },
            profile_picture: { type: "string", format: "uri", nullable: true },
            social_links: { type: "object", nullable: true }
          }
        },
        Category: {
          type: "object",
          properties: {
            id: { type: "string" },
            name: { type: "string" },
            slug: { type: "string" },
            description: { type: "string", nullable: true },
            icon_url: { type: "string", nullable: true },
            created_at: { type: "string", format: "date-time" },
            updated_at: { type: "string", format: "date-time" }
          }
        },
        CreateCategoryInput: {
          type: "object",
          required: ["name", "slug"],
          properties: {
            name: { type: "string" },
            slug: { type: "string" },
            description: { type: "string" },
            icon_url: { type: "string", format: "uri" }
          }
        },
        UpdateCategoryInput: {
          type: "object",
          properties: {
            name: { type: "string" },
            slug: { type: "string" },
            description: { type: "string", nullable: true },
            icon_url: { type: "string", format: "uri", nullable: true }
          }
        },
        Article: {
          type: "object",
          properties: {
            id: { type: "string" },
            title: { type: "string" },
            slug: { type: "string" },
            content: { type: "string" },
            summary: { type: "string", nullable: true },
            featured_image_url: { type: "string", nullable: true },
            author_id: { type: "string" },
            category_id: { type: "string" },
            status: { type: "string", enum: ["DRAFT", "PUBLISHED", "ARCHIVED"] },
            published_at: { type: "string", format: "date-time", nullable: true },
            views_count: { type: "number" },
            created_at: { type: "string", format: "date-time" },
            updated_at: { type: "string", format: "date-time" }
          }
        },
        CreateArticleInput: {
          type: "object",
          required: ["title", "slug", "content", "author_id", "category_id"],
          properties: {
            title: { type: "string" },
            slug: { type: "string" },
            content: { type: "string" },
            summary: { type: "string" },
            featured_image_url: { type: "string", format: "uri" },
            author_id: { type: "string" },
            category_id: { type: "string" },
            status: { type: "string", enum: ["DRAFT", "PUBLISHED", "ARCHIVED"] },
            published_at: { type: "string", format: "date-time" },
            views_count: { type: "number" }
          }
        },
        UpdateArticleInput: {
          type: "object",
          properties: {
            title: { type: "string" },
            slug: { type: "string" },
            content: { type: "string" },
            summary: { type: "string", nullable: true },
            featured_image_url: { type: "string", format: "uri", nullable: true },
            author_id: { type: "string" },
            category_id: { type: "string" },
            status: { type: "string", enum: ["DRAFT", "PUBLISHED", "ARCHIVED"] },
            published_at: { type: "string", format: "date-time", nullable: true },
            views_count: { type: "number" }
          }
        },
        Comment: {
          type: "object",
          properties: {
            id: { type: "string" },
            article_id: { type: "string" },
            user_name: { type: "string" },
            email: { type: "string", format: "email" },
            comment_text: { type: "string" },
            is_approved: { type: "boolean" },
            created_at: { type: "string", format: "date-time" }
          }
        },
        CreateCommentInput: {
          type: "object",
          required: ["article_id", "user_name", "email", "comment_text"],
          properties: {
            article_id: { type: "string" },
            user_name: { type: "string" },
            email: { type: "string", format: "email" },
            comment_text: { type: "string" },
            is_approved: { type: "boolean" }
          }
        },
        UpdateCommentInput: {
          type: "object",
          properties: {
            user_name: { type: "string" },
            email: { type: "string", format: "email" },
            comment_text: { type: "string" },
            is_approved: { type: "boolean" }
          }
        },
        Subscriber: {
          type: "object",
          properties: {
            id: { type: "string" },
            email: { type: "string", format: "email" },
            is_active: { type: "boolean" },
            subscribed_at: { type: "string", format: "date-time" }
          }
        },
        CreateSubscriberInput: {
          type: "object",
          required: ["email"],
          properties: {
            email: { type: "string", format: "email" },
            is_active: { type: "boolean" }
          }
        },
        UpdateSubscriberInput: {
          type: "object",
          properties: {
            email: { type: "string", format: "email" },
            is_active: { type: "boolean" }
          }
        }
      }
    }
  },
  apis: [
    path.join(process.cwd(), "src/modules/**/*.ts"),
    path.join(process.cwd(), "src/modules/**/*.js"),
    path.join(process.cwd(), "dist/modules/**/*.js")
  ]
});
