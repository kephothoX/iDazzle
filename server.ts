/**
 * IDazzle Beauty API - Unified Angular SSR Server
 * Works in both development and production
 * Integrates YouCam API endpoints for beauty and fashion features
 */

import { APP_BASE_HREF } from "@angular/common";
import { CommonEngine } from "@angular/ssr/node";
import express from "express";
import { join } from "node:path";
import {
  bootstrapApplication,
  type BootstrapContext,
} from "@angular/platform-browser";
import { AppComponent } from "./src/app/app.component";
import { config } from "./src/app/app.config.server";



const bootstrap = (context?: BootstrapContext) =>
  bootstrapApplication(AppComponent, config, context);

// Determine if we're in development or production
const isDevelopment = process.env["NODE_ENV"] !== "production";

export function app(): express.Express {
  const server = express();
  // Use process.cwd() as base - works correctly after webpack bundling
  const distFolder = join(process.cwd(), "dist", "idazzle");
  const browserDistFolder = join(distFolder, "browser");
  const indexHtml = join(browserDistFolder, "index.html");

  // Middleware to parse JSON bodies (required for base64 images)
  server.use(express.json({ limit: "50mb" }));
  server.use(express.urlencoded({ extended: true, limit: "50mb" }));

  const commonEngine = new CommonEngine();

  server.set("view engine", "html");
  server.set("views", browserDistFolder);

  // ==================== API ROUTES (BEFORE STATIC FILES) ====================

  // Health check
  server.get("/health", (_req, res) => {
    res.json({
      success: true,
      status: "healthy",
      timestamp: new Date().toISOString(),
      version: "2.0.0",
      mode: isDevelopment ? "development" : "production",
      services: {
        youcam: !!process.env["YOUCAM_API_KEY"],
        gemini: !!process.env["GEMINI_API_KEY"],
        nanoBanana: !!process.env["NANO_BANANA_API_KEY"],
      },
    });
  });

  // API info
  server.get("/api", (_req, res) => {
    res.json({
      success: true,
      message: `IDazzle Beauty API - ${isDevelopment ? "Development" : "Production"} Mode`,
      version: "2.0.0",
      endpoints: {
        health: "GET /health",
        youcam: {
          faceAnalysis: "POST /api/youcam/face-analysis",
          skinAnalysis: "POST /api/youcam/skin-analysis",
          makeupRecommendations: "POST /api/youcam/makeup-recommendations",
          virtualTryOn: "POST /api/youcam/virtual-try-on",
          beautyScore: "POST /api/youcam/beauty-score",
          hairColorTryOn: "POST /api/youcam/hair-color-try-on",
          hairstyleTryOn: "POST /api/youcam/hairstyle-try-on",
          applyFilter: "POST /api/youcam/apply-filter",
          fashionRecommendations: "POST /api/youcam/fashion-recommendations",
          colorAnalysis: "POST /api/youcam/color-analysis",
          productMatching: "POST /api/youcam/product-matching",
          faceEnhance: "POST /api/youcam/face-enhance",
          arMakeup: "POST /api/youcam/ar-makeup",
        },
        gemini: {
          general: "POST /api/gemini",
          makeupArtists: "POST /api/gemini/makeup-artists",
          makeupShops: "POST /api/gemini/makeup-shops",
          beautyServices: "POST /api/gemini/beauty-services",
          beautyResources: "POST /api/gemini/beauty-resources",
        },
        nanoBanana: {
          generate: "POST /api/nano-banana/generate",
          virtualTryOn: "POST /api/nano-banana/virtual-try-on",
          makeupLook: "POST /api/nano-banana/makeup-look",
          fashionOutfit: "POST /api/nano-banana/fashion-outfit",
        },
      },
    });
  });

  // Face Analysis
  server.post("/api/youcam/face-analysis", async (req, res) => {
    try {
      const { image, options } = req.body;
      if (!image) {
        res.status(400).json({ success: false, error: "Image is required" });
        return;
      }
      const apiKey = process.env["YOUCAM_API_KEY"] || "";
      const result = await callYouCamAPI(
        "face-analysis",
        { image, options },
        apiKey,
      );
      res.json(result);
    } catch (error: any) {
      console.error("Face analysis error:", error);
      res.status(500).json({ success: false, error: "Internal server error" });
    }
  });

  // Skin Analysis
  server.post("/api/youcam/skin-analysis", async (req, res) => {
    try {
      const { image } = req.body;
      if (!image) {
        res.status(400).json({ success: false, error: "Image is required" });
        return;
      }
      const apiKey = process.env["YOUCAM_API_KEY"] || "";
      const result = await callYouCamAPI("skin-analysis", { image }, apiKey);
      res.json(result);
    } catch (error: any) {
      console.error("Skin analysis error:", error);
      res.status(500).json({ success: false, error: "Internal server error" });
    }
  });

  // Makeup Recommendations
  server.post("/api/youcam/makeup-recommendations", async (req, res) => {
    try {
      const { image } = req.body;
      if (!image) {
        res.status(400).json({ success: false, error: "Image is required" });
        return;
      }
      const apiKey = process.env["YOUCAM_API_KEY"] || "";
      const result = await callYouCamAPI(
        "makeup-recommendations",
        { image },
        apiKey,
      );
      res.json(result);
    } catch (error: any) {
      console.error("Makeup recommendations error:", error);
      res.status(500).json({ success: false, error: "Internal server error" });
    }
  });

  // Virtual Try-On
  server.post("/api/youcam/virtual-try-on", async (req, res) => {
    try {
      const { image, productImage, productType } = req.body;
      if (!image || !productImage) {
        res.status(400).json({
          success: false,
          error: "Image and productImage are required",
        });
        return;
      }
      const apiKey = process.env["YOUCAM_API_KEY"] || "";
      const result = await callYouCamAPI(
        "virtual-try-on",
        { image, productImage, productType },
        apiKey,
      );
      res.json(result);
    } catch (error: any) {
      console.error("Virtual try-on error:", error);
      res.status(500).json({ success: false, error: "Internal server error" });
    }
  });

  // Beauty Score
  server.post("/api/youcam/beauty-score", async (req, res) => {
    try {
      const { image } = req.body;
      if (!image) {
        res.status(400).json({ success: false, error: "Image is required" });
        return;
      }
      const apiKey = process.env["YOUCAM_API_KEY"] || "";
      const result = await callYouCamAPI("beauty-score", { image }, apiKey);
      res.json(result);
    } catch (error: any) {
      console.error("Beauty score error:", error);
      res.status(500).json({ success: false, error: "Internal server error" });
    }
  });

  // Hair Color Try-On
  server.post("/api/youcam/hair-color-try-on", async (req, res) => {
    try {
      const { image, hairColor, intensity } = req.body;
      if (!image) {
        res.status(400).json({ success: false, error: "Image is required" });
        return;
      }
      const apiKey = process.env["YOUCAM_API_KEY"] || "";
      const result = await callYouCamAPI(
        "hair-color-try-on",
        { image, hairColor, intensity },
        apiKey,
      );
      res.json(result);
    } catch (error: any) {
      console.error("Hair color try-on error:", error);
      res.status(500).json({ success: false, error: "Internal server error" });
    }
  });

  // Hairstyle Try-On
  server.post("/api/youcam/hairstyle-try-on", async (req, res) => {
    try {
      const { image, hairstyle, length, texture } = req.body;
      if (!image) {
        res.status(400).json({ success: false, error: "Image is required" });
        return;
      }
      const apiKey = process.env["YOUCAM_API_KEY"] || "";
      const result = await callYouCamAPI(
        "hairstyle-try-on",
        { image, hairstyle, length, texture },
        apiKey,
      );
      res.json(result);
    } catch (error: any) {
      console.error("Hairstyle try-on error:", error);
      res.status(500).json({ success: false, error: "Internal server error" });
    }
  });

  // Apply Filter
  server.post("/api/youcam/apply-filter", async (req, res) => {
    try {
      const { image, filterType, filterIntensity } = req.body;
      if (!image) {
        res.status(400).json({ success: false, error: "Image is required" });
        return;
      }
      const apiKey = process.env["YOUCAM_API_KEY"] || "";
      const result = await callYouCamAPI(
        "apply-filter",
        { image, filterType, filterIntensity },
        apiKey,
      );
      res.json(result);
    } catch (error: any) {
      console.error("Apply filter error:", error);
      res.status(500).json({ success: false, error: "Internal server error" });
    }
  });

  // Fashion Recommendations
  server.post("/api/youcam/fashion-recommendations", async (req, res) => {
    try {
      const { image, bodyType, preferences } = req.body;
      if (!image) {
        res.status(400).json({ success: false, error: "Image is required" });
        return;
      }
      const apiKey = process.env["YOUCAM_API_KEY"] || "";
      const result = await callYouCamAPI(
        "fashion-recommendations",
        { image, bodyType, preferences },
        apiKey,
      );
      res.json(result);
    } catch (error: any) {
      console.error("Fashion recommendations error:", error);
      res.status(500).json({ success: false, error: "Internal server error" });
    }
  });

  // Color Analysis
  server.post("/api/youcam/color-analysis", async (req, res) => {
    try {
      const { image, analysisType } = req.body;
      if (!image) {
        res.status(400).json({ success: false, error: "Image is required" });
        return;
      }
      const apiKey = process.env["YOUCAM_API_KEY"] || "";
      const result = await callYouCamAPI(
        "color-analysis",
        { image, analysisType },
        apiKey,
      );
      res.json(result);
    } catch (error: any) {
      console.error("Color analysis error:", error);
      res.status(500).json({ success: false, error: "Internal server error" });
    }
  });

  // Product Matching
  server.post("/api/youcam/product-matching", async (req, res) => {
    try {
      const { image, category, preferences } = req.body;
      if (!image) {
        res.status(400).json({ success: false, error: "Image is required" });
        return;
      }
      const apiKey = process.env["YOUCAM_API_KEY"] || "";
      const result = await callYouCamAPI(
        "product-matching",
        { image, category, preferences },
        apiKey,
      );
      res.json(result);
    } catch (error: any) {
      console.error("Product matching error:", error);
      res.status(500).json({ success: false, error: "Internal server error" });
    }
  });

  // Face Enhancement
  server.post("/api/youcam/face-enhance", async (req, res) => {
    try {
      const { image, enhancements } = req.body;
      if (!image) {
        res.status(400).json({ success: false, error: "Image is required" });
        return;
      }
      const apiKey = process.env["YOUCAM_API_KEY"] || "";
      const result = await callYouCamAPI(
        "face-enhance",
        { image, enhancements },
        apiKey,
      );
      res.json(result);
    } catch (error: any) {
      console.error("Face enhancement error:", error);
      res.status(500).json({ success: false, error: "Internal server error" });
    }
  });

  // AR Makeup
  server.post("/api/youcam/ar-makeup", async (req, res) => {
    try {
      const { image, makeupType, products } = req.body;
      if (!image) {
        res.status(400).json({ success: false, error: "Image is required" });
        return;
      }
      const apiKey = process.env["YOUCAM_API_KEY"] || "";
      const result = await callYouCamAPI(
        "ar-makeup",
        { image, makeupType, products },
        apiKey,
      );
      res.json(result);
    } catch (error: any) {
      console.error("AR makeup error:", error);
      res.status(500).json({ success: false, error: "Internal server error" });
    }
  });

  // Gemini API Route
  server.post("/api/gemini", async (req, res) => {
    try {
      const { prompt } = req.body;
      if (!prompt) {
        res.status(400).json({ success: false, error: "Prompt is required" });
        return;
      }
      const apiKey = process.env["GEMINI_API_KEY"] || "";
      const result = await callGeminiAPI(prompt, apiKey);
      res.json(result);
    } catch (error: any) {
      console.error("Gemini API error:", error);
      res.status(500).json({ success: false, error: "Internal server error" });
    }
  });

  // ==================== LOCATION-BASED GEMINI API ROUTES ====================

  // Get makeup artists near a location
  server.post("/api/gemini/makeup-artists", async (req, res) => {
    try {
      const { location, specialty, priceRange } = req.body;
      if (!location) {
        res.status(400).json({ success: false, error: "Location is required" });
        return;
      }
      const apiKey = process.env["GEMINI_API_KEY"] || "";
      const prompt = `Find makeup artists${specialty ? ` specializing in ${specialty}` : ''} near ${location}${priceRange ? ` with price range ${priceRange}` : ''}. Return JSON array with: name, specialty (array), location, address, phone, email, website, rating, reviews count, price range, availability, portfolio (array of image URLs), certifications (array), years of experience, and description.`;
      const result = await callGeminiAPI(prompt, apiKey);
      res.json(result);
    } catch (error: any) {
      console.error("Gemini makeup artists error:", error);
      res.status(500).json({ success: false, error: "Internal server error" });
    }
  });

  // Get makeup shops near a location
  server.post("/api/gemini/makeup-shops", async (req, res) => {
    try {
      const { location, products, services } = req.body;
      if (!location) {
        res.status(400).json({ success: false, error: "Location is required" });
        return;
      }
      const apiKey = process.env["GEMINI_API_KEY"] || "";
      const prompt = `Find makeup shops near ${location}${products ? ` selling ${products.join(', ')}` : ''}${services ? ` offering ${services.join(', ')}` : ''}. Return JSON array with: name, location, address, phone, email, website, rating, reviews count, price range, products (array), brands (array), opening hours, services (array), and description.`;
      const result = await callGeminiAPI(prompt, apiKey);
      res.json(result);
    } catch (error: any) {
      console.error("Gemini makeup shops error:", error);
      res.status(500).json({ success: false, error: "Internal server error" });
    }
  });

  // Get beauty services (salons, spas) near a location
  server.post("/api/gemini/beauty-services", async (req, res) => {
    try {
      const { location, serviceType, priceRange } = req.body;
      if (!location) {
        res.status(400).json({ success: false, error: "Location is required" });
        return;
      }
      const apiKey = process.env["GEMINI_API_KEY"] || "";
      const prompt = `Find beauty services${serviceType ? ` (${serviceType})` : ''} near ${location}${priceRange ? ` with price range ${priceRange}` : ''}. Return JSON array with: name, type (salon/spa/beauty_bar/makeup_studio), location, address, phone, website, rating, reviews count, price range, services (array), opening hours, certifications (array), and description.`;
      const result = await callGeminiAPI(prompt, apiKey);
      res.json(result);
    } catch (error: any) {
      console.error("Gemini beauty services error:", error);
      res.status(500).json({ success: false, error: "Internal server error" });
    }
  });

  // Get complete beauty resources for a location
  server.post("/api/gemini/beauty-resources", async (req, res) => {
    try {
      const { location } = req.body;
      if (!location) {
        res.status(400).json({ success: false, error: "Location is required" });
        return;
      }
      const apiKey = process.env["GEMINI_API_KEY"] || "";
      const prompt = `Find all beauty resources in ${location} including: makeup artists, makeup shops, salons, spas, and beauty studios. Return JSON with "artists" array (name, specialty, location, address, phone, rating, price range), "shops" array (name, location, address, phone, products, brands, rating), and "services" array (name, type, location, address, phone, services, rating, price range).`;
      const result = await callGeminiAPI(prompt, apiKey);
      res.json(result);
    } catch (error: any) {
      console.error("Gemini beauty resources error:", error);
      res.status(500).json({ success: false, error: "Internal server error" });
    }
  });

  // ==================== NANO BANANA IMAGE GENERATION ROUTES ====================

  // Generate image from prompt
  server.post("/api/nano-banana/generate", async (req, res) => {
    try {
      const { prompt, negativePrompt, width, height, steps, seed, style } = req.body;
      if (!prompt) {
        res.status(400).json({ success: false, error: "Prompt is required" });
        return;
      }
      const result = await callNanoBananaAPI({
        prompt,
        negativePrompt,
        width,
        height,
        steps,
        seed,
        style
      });
      res.json(result);
    } catch (error: any) {
      console.error("Nano Banana generate error:", error);
      res.status(500).json({ success: false, error: "Internal server error" });
    }
  });

  // Virtual try-on
  server.post("/api/nano-banana/virtual-try-on", async (req, res) => {
    try {
      const { userImage, productImage, productType, productColor, productStyle } = req.body;
      if (!userImage || !productType) {
        res.status(400).json({ success: false, error: "User image and product type are required" });
        return;
      }
      const result = await callNanoBananaTryOnAPI({
        userImage,
        productImage,
        productType,
        productColor,
        productStyle
      });
      res.json(result);
    } catch (error: any) {
      console.error("Nano Banana virtual try-on error:", error);
      res.status(500).json({ success: false, error: "Internal server error" });
    }
  });

  // Generate makeup look
  server.post("/api/nano-banana/makeup-look", async (req, res) => {
    try {
      const { userImage, lipColor, eyeShadow, blush, foundation, style } = req.body;
      if (!userImage) {
        res.status(400).json({ success: false, error: "User image is required" });
        return;
      }
      const result = await callNanoBananaMakeupAPI({
        userImage,
        lipColor,
        eyeShadow,
        blush,
        foundation,
        style: style || 'natural'
      });
      res.json(result);
    } catch (error: any) {
      console.error("Nano Banana makeup look error:", error);
      res.status(500).json({ success: false, error: "Internal server error" });
    }
  });

  // Generate fashion outfit
  server.post("/api/nano-banana/fashion-outfit", async (req, res) => {
    try {
      const { description, style, colors, occasion, referenceImage } = req.body;
      if (!description || !style || !colors) {
        res.status(400).json({ success: false, error: "Description, style, and colors are required" });
        return;
      }
      const result = await callNanoBananaFashionAPI({
        description,
        style,
        colors,
        occasion,
        referenceImage
      });
      res.json(result);
    } catch (error: any) {
      console.error("Nano Banana fashion outfit error:", error);
      res.status(500).json({ success: false, error: "Internal server error" });
    }
  });

  // ==================== STATIC FILES & SSR ====================

  // Serve static files from /browser
  server.use(
    express.static(browserDistFolder, {
      maxAge: "1y",
      index: false,
    }),
  );

  // All other routes return the Angular app
  server.get(/^\/.*/, (req, res, next) => {
    const { protocol, originalUrl, baseUrl, headers } = req;

    commonEngine
      .render({
        bootstrap,
        documentFilePath: indexHtml,
        url: `${protocol}://${headers.host}${originalUrl}`,
        publicPath: browserDistFolder,
        providers: [{ provide: APP_BASE_HREF, useValue: baseUrl }],
      })
      .then((html) => res.send(html))
      .catch((err) => {
        console.error("SSR Error:", err);
        next(err);
      });
  });

  return server;
}

/**
 * Call YouCam API endpoint
 */
async function callYouCamAPI(
  endpoint: string,
  data: any,
  apiKey: string,
): Promise<any> {
  const baseUrl =
    process.env["YOUCAM_API_URL"] || "https://yce.makeupar.com/ai-api/";

  try {
    // If no API key, return mock/demo response
    if (!apiKey || apiKey === "YOUR_API_KEY_HERE") {
      return getMockResponse(endpoint, data);
    }

    const response = await fetch(`${baseUrl}${endpoint}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
        "X-API-Key": apiKey,
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();
    return { success: response.ok, data: result };
  } catch (error: any) {
    console.error("YouCam API Error:", error.message);
    return getMockResponse(endpoint, data);
  }
}

/**
 * Call Gemini API endpoint
 */
async function callGeminiAPI(prompt: string, apiKey: string): Promise<any> {
  const baseUrl =
    process.env["GEMINI_API_URL"] ||
    "https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent";

  try {
    // If no API key, return mock/demo response
    if (!apiKey || apiKey === "YOUR_API_KEY_HERE") {
      return {
        candidates: [
          {
            content: {
              parts: [{ text: "This is a mock response from the Gemini API." }],
            },
          },
        ],
      };
    }

    const response = await fetch(`${baseUrl}?key=${apiKey}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
      }),
    });

    const result = await response.json();
    return result;
  } catch (error: any) {
    console.error("Gemini API Error:", error.message);
    return {
      candidates: [
        {
          content: {
            parts: [{ text: "This is a mock response due to an error." }],
          },
        },
      ],
    };
  }
}

/**
 * Call Nano Banana API for image generation
 */
async function callNanoBananaAPI(data: {
  prompt: string;
  negativePrompt?: string;
  width?: number;
  height?: number;
  steps?: number;
  seed?: number;
  style?: string;
}): Promise<any> {
  const apiUrl = process.env["NANO_BANANA_API_URL"] || "https://api.nanobanana.com/v1/images";
  const apiKey = process.env["NANO_BANANA_API_KEY"] || "";

  try {
    // If no API key, return demo response
    if (!apiKey || apiKey === "YOUR_NANO_BANANA_API_KEY") {
      return getNanoBananaDemoResponse("generate");
    }

    const response = await fetch(`${apiUrl}/generate`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        prompt: data.prompt,
        negative_prompt: data.negativePrompt || "blurry, low quality, distorted",
        width: data.width || 512,
        height: data.height || 768,
        steps: data.steps || 20,
        seed: data.seed,
        style: data.style
      }),
    });

    const result = await response.json();
    return { success: response.ok, data: result };
  } catch (error: any) {
    console.error("Nano Banana API Error:", error.message);
    return getNanoBananaDemoResponse("generate");
  }
}

/**
 * Call Nano Banana API for virtual try-on
 */
async function callNanoBananaTryOnAPI(data: {
  userImage: string;
  productImage?: string;
  productType: string;
  productColor?: string;
  productStyle?: string;
}): Promise<any> {
  const apiUrl = process.env["NANO_BANANA_API_URL"] || "https://api.nanobanana.com/v1/images";
  const apiKey = process.env["NANO_BANANA_API_KEY"] || "";

  try {
    // If no API key, return demo response
    if (!apiKey || apiKey === "YOUR_NANO_BANANA_API_KEY") {
      return getNanoBananaDemoResponse("tryon");
    }

    const prompt = buildTryOnPrompt(data);
    const response = await fetch(`${apiUrl}/generate`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        prompt,
        negative_prompt: "distorted, unrealistic, poor quality, mismatched colors",
        width: 512,
        height: 768,
        reference_image: data.userImage
      }),
    });

    const result = await response.json();
    return { success: response.ok, data: result };
  } catch (error: any) {
    console.error("Nano Banana Try-On API Error:", error.message);
    return getNanoBananaDemoResponse("tryon");
  }
}

/**
 * Call Nano Banana API for makeup look
 */
async function callNanoBananaMakeupAPI(data: {
  userImage: string;
  lipColor?: string;
  eyeShadow?: string;
  blush?: string;
  foundation?: string;
  style: string;
}): Promise<any> {
  const apiUrl = process.env["NANO_BANANA_API_URL"] || "https://api.nanobanana.com/v1/images";
  const apiKey = process.env["NANO_BANANA_API_KEY"] || "";

  try {
    // If no API key, return demo response
    if (!apiKey || apiKey === "YOUR_NANO_BANANA_API_KEY") {
      return getNanoBananaDemoResponse("makeup");
    }

    const prompt = buildMakeupPrompt(data);
    const response = await fetch(`${apiUrl}/generate`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        prompt,
        negative_prompt: "unnatural, cakey, heavy makeup, unrealistic",
        width: 512,
        height: 768,
        reference_image: data.userImage
      }),
    });

    const result = await response.json();
    return { success: response.ok, data: result };
  } catch (error: any) {
    console.error("Nano Banana Makeup API Error:", error.message);
    return getNanoBananaDemoResponse("makeup");
  }
}

/**
 * Call Nano Banana API for fashion outfit
 */
async function callNanoBananaFashionAPI(data: {
  description: string;
  style: string;
  colors: string[];
  occasion?: string;
  referenceImage?: string;
}): Promise<any> {
  const apiUrl = process.env["NANO_BANANA_API_URL"] || "https://api.nanobanana.com/v1/images";
  const apiKey = process.env["NANO_BANANA_API_KEY"] || "";

  try {
    // If no API key, return demo response
    if (!apiKey || apiKey === "YOUR_NANO_BANANA_API_KEY") {
      return getNanoBananaDemoResponse("fashion");
    }

    const prompt = `${data.style} ${data.occasion || ''} outfit featuring ${data.description}. Colors: ${data.colors.join(', ')}. Professional fashion photography style.`;

    const response = await fetch(`${apiUrl}/generate`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        prompt,
        negative_prompt: "blurry, low quality, amateur photo",
        width: 512,
        height: 768,
        reference_image: data.referenceImage
      }),
    });

    const result = await response.json();
    return { success: response.ok, data: result };
  } catch (error: any) {
    console.error("Nano Banana Fashion API Error:", error.message);
    return getNanoBananaDemoResponse("fashion");
  }
}

/**
 * Build try-on prompt based on product type
 */
function buildTryOnPrompt(data: any): string {
  switch (data.productType) {
    case 'clothing':
      return `Person wearing ${data.productStyle || 'fashionable'} ${data.productColor || ''} clothing item. High quality fashion photography, natural lighting, professional studio shot.`;
    case 'accessories':
      return `Person wearing ${data.productStyle || 'stylish'} accessory in ${data.productColor || ''}. Elegant fashion photography, accessory clearly visible.`;
    case 'makeup':
      return `Person with ${data.productColor || 'natural'} makeup look. Professional beauty photography, soft lighting, flawless skin.`;
    case 'hair':
      return `Person with ${data.productStyle || 'stylish'} hairstyle in ${data.productColor || ''}. Professional hair styling photography.`;
    default:
      return `Fashionable person wearing ${data.productColor || ''} item. Professional fashion photography.`;
  }
}

/**
 * Build makeup prompt based on makeup elements
 */
function buildMakeupPrompt(data: any): string {
  const styleDescriptions: Record<string, string> = {
    natural: 'subtle, barely-there makeup that enhances natural features',
    glam: 'glamorous, full-coverage makeup with dramatic elements',
    dramatic: 'bold, statement makeup with intense colors and contrast',
    everyday: 'practical, comfortable makeup suitable for daily wear'
  };

  let makeupElements = [];
  if (data.lipColor) makeupElements.push(`${data.lipColor} lipstick`);
  if (data.eyeShadow) makeupElements.push(`${data.eyeShadow} eye shadow`);
  if (data.blush) makeupElements.push(`${data.blush} blush`);
  if (data.foundation) makeupElements.push(`${data.foundation} foundation`);

  return `Beautiful face with ${makeupElements.length > 0 ? makeupElements.join(', ') : 'flawless makeup'}. ${styleDescriptions[data.style] || styleDescriptions.natural} makeup style. Professional beauty photography, softbox lighting, high resolution, magazine quality.`;
}

/**
 * Get demo response for Nano Banana API
 */
function getNanoBananaDemoResponse(type: string): any {
  const demoImages: Record<string, string> = {
    generate: 'https://images.unsplash.com/photo-1558171813-4c088753af8f?w=512',
    tryon: 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?w=512',
    makeup: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=512',
    fashion: 'https://images.unsplash.com/photo-1558171813-4c088753af8f?w=512'
  };

  return {
    success: true,
    data: {
      imageUrl: demoImages[type] || demoImages.generate,
      generationId: `demo-${type}-${Date.now()}`
    },
    demo: true
  };
}

/**
 * Get mock/demo response when API key is not configured
 */
function getMockResponse(endpoint: string, data: any): any {
  const mockResponses: Record<string, any> = {
    "face-analysis": {
      success: true,
      data: {
        faceShape: { type: "oval", confidence: 0.92 },
        skinAnalysis: {
          skinType: "combination",
          tone: "medium",
          undertone: "warm",
          concerns: [],
          hydrationLevel: 72,
          oiliness: 45,
          texture: 78,
        },
        features: {
          eyeColor: "Brown",
          eyeShape: "Almond",
          lipShape: "Full",
          noseShape: "Straight",
        },
        demographics: { estimatedAge: 28, gender: "Female" },
        beautyScore: 85,
      },
      demo: true,
    },
    "skin-analysis": {
      success: true,
      data: {
        skinType: "combination",
        tone: "medium",
        undertone: "warm",
        hydrationLevel: 72,
        oiliness: 45,
        texture: 78,
        concerns: [
          { type: "Fine Lines", severity: "mild", location: "forehead" },
        ],
      },
      demo: true,
    },
    "makeup-recommendations": {
      success: true,
      data: {
        foundation: { shade: "Medium Warm", coverage: "medium" },
        blush: ["#E8A598", "#D4786A"],
        lipstick: ["#C75B5B", "#8B4513"],
        eyeshadow: ["#8B6914", "#DAA520"],
      },
      demo: true,
    },
    "beauty-score": {
      success: true,
      data: {
        score: 88,
        breakdown: { symmetry: 92, skinHealth: 85, features: 88, overall: 88 },
      },
      demo: true,
    },
    "hair-color-try-on": {
      success: true,
      data: {
        resultImageUrl:
          "https://images.unsplash.com/photo-1522337660859-02fbefca4702?w=512",
        hairColor: data.hairColor || "#4A3728",
        intensity: data.intensity || 0.8,
        fittingScore: 88,
        styleMatch: 85,
        colorMatch: 92,
      },
      demo: true,
    },
    "hairstyle-try-on": {
      success: true,
      data: {
        resultImageUrl:
          "https://images.unsplash.com/photo-1522337660859-02fbefca4702?w=512",
        hairstyle: data.hairstyle || "bob",
        fittingScore: 90,
      },
      demo: true,
    },
    "apply-filter": {
      success: true,
      data: {
        resultImageUrl:
          "https://images.unsplash.com/photo-1522337660859-02fbefca4702?w=512",
        filterType: data.filterType || "natural",
        intensity: data.filterIntensity || 0.7,
      },
      demo: true,
    },
    "color-analysis": {
      success: true,
      data: {
        skinTone: {
          tone: "Medium",
          hexCode: "#C8A17D",
          temperature: "Warm",
          undertone: "Peachy",
          depth: "Medium",
        },
        seasonalType: {
          season: "Autumn",
          subSeason: "Soft Autumn",
          characteristics: ["Warm undertones", "Muted saturation"],
        },
        recommendedColors: {
          excellent: [
            { name: "Burnt Orange", hexCode: "#CC5500" },
            { name: "Olive Green", hexCode: "#556B2F" },
          ],
          good: [
            { name: "Navy Blue", hexCode: "#000080" },
            { name: "Burgundy", hexCode: "#800020" },
          ],
        },
      },
      demo: true,
    },
    "fashion-recommendations": {
      success: true,
      data: {
        bodyType: "hourglass",
        faceShape: "oval",
        recommendations: {
          clothing: [
            {
              category: "Dresses",
              styles: ["Wrap Dress", "A-Line"],
              colors: ["#2C3E50", "#E74C3C"],
            },
          ],
          accessories: [
            {
              category: "Jewelry",
              types: ["Statement Necklaces"],
              metals: ["Gold"],
            },
          ],
        },
      },
      demo: true,
    },
    "product-matching": {
      success: true,
      data: {
        category: data.category || "makeup",
        analysis: {
          skinTone: "Medium Warm",
          skinType: "Combination",
          undertone: "Peachy",
          faceShape: "Oval",
        },
        products: [
          {
            id: "1",
            name: "Luminous Silk Foundation",
            brand: "Giorgio Armani",
            shade: "Medium Warm 6.5",
            price: 64,
            rating: 4.8,
            matchScore: 95,
          },
          {
            id: "2",
            name: "Pro Filt'r Soft Matte",
            brand: "Fenty Beauty",
            shade: "240",
            price: 38,
            rating: 4.7,
            matchScore: 92,
          },
        ],
      },
      demo: true,
    },
    "face-enhance": {
      success: true,
      data: {
        resultImageUrl:
          "https://images.unsplash.com/photo-1522337660859-02fbefca4702?w=512",
        enhancements: data.enhancements || ["smooth", "brighten"],
      },
      demo: true,
    },
    "ar-makeup": {
      success: true,
      data: {
        resultImageUrl:
          "https://images.unsplash.com/photo-1522337660859-02fbefca4702?w=512",
        makeupType: data.makeupType || "natural",
        products: data.products || [],
      },
      demo: true,
    },
  };

  return (
    mockResponses[endpoint] || {
      success: true,
      data: { demo: true, endpoint },
      demo: true,
    }
  );
}

function run(): void {
  const port = process.env["PORT"] || 4200;
  const server = app();
  server.listen(port, () => {
    console.log(
      `🚀 IDazzle SSR Server (${isDevelopment ? "Development" : "Production"}) running on http://localhost:${port}`,
    );
    console.log(`📡 API endpoints available at http://localhost:${port}/api`);
    console.log(`💚 Health check: http://localhost:${port}/health`);
  });
}

run();
