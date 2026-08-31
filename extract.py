import sys
from pptx import Presentation

def extract_text(pptx_path):
    try:
        prs = Presentation(pptx_path)
        for i, slide in enumerate(prs.slides):
            print(f"--- Slide {i+1} ---")
            for shape in slide.shapes:
                if hasattr(shape, "text"):
                    print(shape.text)
            print()
    except Exception as e:
        print(f"Error reading pptx: {e}", file=sys.stderr)

if __name__ == '__main__':
    extract_text('public/PCE_Presentation_11-09-2024.pptx')
