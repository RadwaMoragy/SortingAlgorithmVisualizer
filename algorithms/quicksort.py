import sys
import json

# Global steps list for the animation
steps = []

def quick_sort(arr, low, high):
    if low < high:
        # 1. Partition the array and get the pivot index
        pi = partition(arr, low, high)

        # 2. Recursively sort elements before and after partition
        quick_sort(arr, low, pi - 1)
        quick_sort(arr, pi + 1, high)

def partition(arr, low, high):
    # Choose the last element as the pivot (same as your code)
    pivot = arr[high]
    
    # Index of the smaller element
    i = low - 1
    
    for j in range(low, high):
        # SNAPSHOT: Compare current element (j) with Pivot (high)
        steps.append({
            "array": list(arr),
            "compare": [j, high],
            "swap": False
        })

        # If current element is smaller than the pivot
        if arr[j] < pivot:
            i += 1
            
            # Swap arr[i] and arr[j]
            arr[i], arr[j] = arr[j], arr[i]
            
            # SNAPSHOT: Show the swap (Purple)
            steps.append({
                "array": list(arr),
                "compare": [i, j], 
                "swap": True
            })

    # Swap the pivot element with the greater element at i+1
    arr[i + 1], arr[high] = arr[high], arr[i + 1]
    
    # SNAPSHOT: Final Pivot Swap
    steps.append({
        "array": list(arr),
        "compare": [i + 1, high],
        "swap": True
    })
    
    return i + 1

if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit(1)

    try:
        # 1. Parse Input
        arr = json.loads(sys.argv[1])
        
        # 2. Record Initial State
        steps.append({"array": list(arr), "compare": [], "swap": False})
        
        # 3. Run Sort
        quick_sort(arr, 0, len(arr) - 1)
        
        # 4. Record Final State
        steps.append({"array": list(arr), "compare": [], "swap": False})
        
        # 5. Output JSON
        print(json.dumps(steps))
        
    except Exception as e:
        print(json.dumps([]))