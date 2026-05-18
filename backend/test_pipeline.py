import asyncio
import time
import os
from dotenv import load_dotenv
import json

# Load environment variables
load_dotenv()

from agents.graph import analysis_graph

async def test_pdf_analysis(pdf_path):
    print(f"Starting test with: {pdf_path}")
    
    if not os.path.exists(pdf_path):
        print(f"Error: File not found at {pdf_path}")
        return

    with open(pdf_path, "rb") as f:
        content = f.read()

    initial_state = {
        "document_bytes": content,
        "document_name": os.path.basename(pdf_path),
        "options": {"clause_extraction": True, "risk_scoring": True, "summary": True},
        "clauses": [],
        "risk_score": None,
        "summary": None,
        "recommendations": [],
        "agent_events": []
    }

    print("Invoking graph...")
    start_total = time.time()
    
    # We can use the stream method to see events as they happen if we want, 
    # but for now let's just use ainvoke
    try:
        result = await analysis_graph.ainvoke(initial_state)
        end_total = time.time()
        
        print(f"\nTotal Time: {end_total - start_total:.2f} seconds")
        print("\n--- Results ---")
        print(f"Risk Score: {result.get('risk_score')}")
        print(f"Clauses Extracted: {len(result.get('clauses', []))}")
        print(f"Summary Length: {len(result.get('summary', ''))} chars")
        
        print("\n--- Agent Events ---")
        for event in result.get("agent_events", []):
            print(f"[{event['agent']}] {event['status']}: {event.get('meta', '')}")

        # Save result to a file for review
        output_file = "test_result.json"
        with open(output_file, "w") as f:
            # Remove bytes from result for JSON serialization
            serializable_result = {k: v for k, v in result.items() if k != "document_bytes"}
            json.dump(serializable_result, f, indent=2)
        print(f"\nFull results saved to {output_file}")

    except Exception as e:
        print(f"An error occurred: {e}")
        import traceback
        traceback.print_exc()

if __name__ == "__main__":
    pdf_path = r"C:\Users\zabih\Downloads\sample_legal_contract.pdf"
    asyncio.run(test_pdf_analysis(pdf_path))
