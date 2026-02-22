import sys
import json

def insertion_sort(arr):
    steps = []
    n = len(arr)
    
    # 1. Record Initial State
    steps.append({"array": arr.copy(), "compare": []})

    for i in range(1, n):
        j = i
        
        # Move the element arr[i] backwards as long as it's smaller than the one before it
        while j > 0:
            # SNAPSHOT: Comparison (Red)
            # We highlight the two elements we are checking
            steps.append({"array": arr.copy(), "compare": [j, j-1]})

            if arr[j] < arr[j-1]:
                # Swap them to move the element down
                arr[j], arr[j-1] = arr[j-1], arr[j]
                
                # SNAPSHOT: After Swap (Purple)
                # Your app.js detects the array change here and triggers the swap animation
                steps.append({"array": arr.copy(), "compare": [j, j-1]})
                
                j -= 1
            else:
                # If it's in the right spot, stop moving it back
                break

    return steps

if __name__ == "__main__":
    if len(sys.argv) != 2:
        print(json.dumps({"error": "Array argument missing"}))
        sys.exit(1)

    try:
        input_array = json.loads(sys.argv[1])
        steps = insertion_sort(input_array)
        print(json.dumps(steps))
    except Exception as e:
        print(json.dumps([]))