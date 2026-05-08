#!/usr/bin/env python3
"""Generate construction/renovation images via ComfyUI SDXL API."""
import json, urllib.request, urllib.error, time, os

COMFY = "10.20.1.141:8188"
CLIENT = "bierbatch"
OUTPUT_DIR = "generated-images"
os.makedirs(OUTPUT_DIR, exist_ok=True)

# Scene definitions: (filename, prompt, width, height, seed)
SCENES = [
    (
        "hero-craftsman.jpg",
        "Photorealistic image of a skilled craftsman at a wooden workbench in a sunlit kitchen renovation, warm afternoon light streaming through a large window, finishing a granite kitchen island, wearing a flannel shirt and tool belt, professional construction photography, natural wood tones, soft lens flare, depth of field, wide angle",
        1344, 768, 1001
    ),
    (
        "kitchen-walnut-soapstone.jpg",
        "Photorealistic interior of a renovated kitchen with rich walnut wood cabinets, dark soapstone countertops, a large central island with bar seating, warm under-cabinet lighting, subway tile backsplash, professional interior photography, warm natural lighting, clean and inviting, wide angle shot",
        1024, 768, 1002
    ),
    (
        "master-bath-marble-brass.jpg",
        "Photorealistic master bathroom renovation with white marble countertops and shower surround, polished brass fixtures and hardware, freestanding soaking tub, large walk-in shower with rainfall head, soft ambient lighting, high-end spa feel, professional interior photography, bright and clean",
        1024, 768, 1003
    ),
    (
        "exterior-rear-addition.jpg",
        "Photorealistic rear addition to a traditional farmhouse-style home, new sunroom or family room extension with large windows, matching brick and siding to existing structure, newly landscaped backyard with green lawn, warm golden hour lighting, professional architectural photography, clear blue sky",
        1024, 768, 1004
    ),
    (
        "kitchen-open-island.jpg",
        "Photorealistic open-concept kitchen renovation, large center island with quartz countertop and seating, floor-to-ceiling windows letting in abundant natural light, open shelving, modern stainless steel appliances, bright airy atmosphere, professional interior photography, wide angle",
        1024, 768, 1005
    ),
    (
        "living-room-finished.jpg",
        "Photorealistic finished living room renovation, exposed wooden ceiling beams, mid-century modern fireplace with stone surround, hardwood floors, large windows with natural light, tasteful furniture arrangement, warm and inviting atmosphere, professional interior photography, cozy",
        1024, 768, 1006
    ),
    (
        "deck-sunset.jpg",
        "Photorealistic wraparound cedar deck on a traditional home at sunset, warm golden light casting long shadows, deck furniture with cushions and potted plants, multi-level deck with stairs, attached to a renovated farmhouse, professional exterior photography, dramatic orange and pink sky",
        1024, 768, 1007
    ),
    (
        "powder-room-pedestal.jpg",
        "Photorealistic small powder room renovation, elegant pedestal sink, decorative accent wall with patterned wallpaper, brass wall sconce lighting, small window with natural light, stylish round mirror, professional interior photography, compact and elegant, detailed",
        768, 1024, 1008
    ),
    (
        "before-1962-dark-kitchen.jpg",
        "Photorealistic before photo of a dark 1960s kitchen, 1962 original condition, dark brown laminate cabinets, drop ceiling with bulkhead, small windows with dated blinds, worn vinyl flooring, cluttered and dated feel, realistic documentary photography style, slightly lower warm lighting",
        1024, 768, 1009
    ),
    (
        "after-open-walnut-kitchen.jpg",
        "Photorealistic after photo of kitchen completely transformed, open concept layout, beautiful walnut wood cabinets with soft-close hardware, soapstone countertops, large island with bar stools, recessed lighting, open shelving, modern farmhouse style, professional interior photography, warm and bright",
        1024, 768, 1010
    ),
    (
        "exterior-farmhouse-front.jpg",
        "Photorealistic front exterior of a renovated traditional farmhouse, freshly painted white siding with black trim, covered front porch with columns, new shingle roof, professionally landscaped front yard with flower beds, mature trees, clear sky, professional architectural photography, welcoming curb appeal",
        1024, 768, 1011
    ),
]

def submit_workflow(prompt_json):
    data = json.dumps(prompt_json).encode()
    req = urllib.request.Request(
        f"http://{COMFY}/prompt",
        data=data,
        headers={"content-type": "application/json"}
    )
    resp = urllib.request.urlopen(req)
    return json.loads(resp.read())["prompt_id"]

def wait_for_completion(prompt_id, timeout=300):
    url = f"http://{COMFY}/history/{prompt_id}"
    start = time.time()
    while time.time() - start < timeout:
        hist = json.loads(urllib.request.urlopen(url).read())
        status = hist.get(prompt_id, {}).get("status", {}).get("status_str", "")
        if status == "success":
            return hist
        if status == "error":
            print(f"  ERROR from server")
            return hist
        time.sleep(2)
    print(f"  TIMEOUT after {timeout}s")
    return hist

def download_image(prompt_id, hist):
    outputs = hist.get(prompt_id, {}).get("outputs", {})
    for node_id, node_data in outputs.items():
        images = node_data.get("images", [])
        for img in images:
            fname = img["filename"]
            subfolder = img.get("subfolder", "")
            img_type = img.get("type", "output")
            params = urllib.parse.urlencode({
                "filename": fname,
                "subfolder": subfolder,
                "type": img_type
            })
            url = f"http://{COMFY}/view?{params}"
            data = urllib.request.urlopen(url).read()
            return data
    return None

import urllib.parse

print(f"Generating {len(SCENES)} images via ComfyUI (SDXL)...")
print(f"Server: {COMFY}")
print(f"Output: {OUTPUT_DIR}/")
print()

completed = 0
failed = 0

for i, (filename, prompt, w, h, seed) in enumerate(SCENES, 1):
    print(f"[{i}/{len(SCENES)}] Generating: {filename} ({w}x{h})")
    
    # Build workflow inline each time to avoid mutation issues
    wf = {
        "3": {
            "class_type": "KSampler",
            "inputs": {
                "seed": seed,
                "steps": 28,
                "cfg": 7.5,
                "sampler_name": "euler",
                "scheduler": "normal",
                "denoise": 1.0,
                "model": ["4", 0],
                "positive": ["6", 0],
                "negative": ["7", 0],
                "latent_image": ["5", 0]
            }
        },
        "4": {
            "class_type": "CheckpointLoaderSimple",
            "inputs": {
                "ckpt_name": "sd_xl_base_1.0.safetensors"
            }
        },
        "5": {
            "class_type": "EmptyLatentImage",
            "inputs": {
                "width": w,
                "height": h,
                "batch_size": 1
            }
        },
        "6": {
            "class_type": "CLIPTextEncode",
            "inputs": {
                "text": prompt,
                "clip": ["4", 1]
            }
        },
        "7": {
            "class_type": "CLIPTextEncode",
            "inputs": {
                "text": "ugly, blurry, low quality, deformed, distorted, watermark, text, signature, out of frame, duplicate, extra limbs, cartoon, illustration, painting",
                "clip": ["4", 1]
            }
        },
        "8": {
            "class_type": "VAEDecode",
            "inputs": {
                "samples": ["3", 0],
                "vae": ["4", 2]
            }
        },
        "9": {
            "class_type": "SaveImage",
            "inputs": {
                "filename_prefix": "bierbach",
                "images": ["8", 0]
            }
        }
    }
    
    payload = {"client_id": CLIENT, "prompt": wf}
    
    try:
        prompt_id = submit_workflow(payload)
        hist = wait_for_completion(prompt_id)
        
        img_data = download_image(prompt_id, hist)
        if img_data:
            path = os.path.join(OUTPUT_DIR, filename)
            with open(path, "wb") as f:
                f.write(img_data)
            print(f"  Saved: {path} ({len(img_data)} bytes)")
            completed += 1
        else:
            print(f"  No image found in outputs")
            failed += 1
    except urllib.error.HTTPError as e:
        body = e.read().decode()
        print(f"  FAILED: HTTP {e.code} - {body[:200]}")
        failed += 1
    except Exception as e:
        print(f"  FAILED: {e}")
        failed += 1

print(f"\nDone! {completed} succeeded, {failed} failed out of {len(SCENES)}")
