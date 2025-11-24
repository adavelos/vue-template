#!/bin/bash

# Vue 3 + Vite Template Instantiation Script
# This script reads project_params.properties and substitutes placeholders in template files

set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
TEMPLATE_DIR="$SCRIPT_DIR"
PROJECT_ROOT="$(dirname "$SCRIPT_DIR")"
PARAMS_FILE="$TEMPLATE_DIR/project_params.properties"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_info() {
    echo -e "${BLUE}ℹ️  $1${NC}"
}

print_success() {
    echo -e "${GREEN}✅ $1${NC}"
}

print_warning() {
    echo -e "${YELLOW}⚠️  $1${NC}"
}

print_error() {
    echo -e "${RED}❌ $1${NC}"
}

# Function to load properties from file
load_properties() {
    local file="$1"
    if [[ ! -f "$file" ]]; then
        print_error "Properties file not found: $file"
        exit 1
    fi

    print_info "Loading properties from: $file"

    # Read properties into associative array
    declare -gA PROPS
    while IFS='=' read -r key value; do
        # Skip comments and empty lines
        [[ $key =~ ^[[:space:]]*# ]] && continue
        [[ -z "$key" ]] && continue

        # Remove leading/trailing whitespace
        key=$(echo "$key" | sed 's/^[[:space:]]*//;s/[[:space:]]*$//')
        value=$(echo "$value" | sed 's/^[[:space:]]*//;s/[[:space:]]*$//')

        PROPS["$key"]="$value"
        print_info "  $key = $value"
    done < "$file"
}

# Function to substitute placeholders in a file
substitute_placeholders() {
    local input_file="$1"
    local output_file="$2"
    local content

    print_info "Processing: $input_file -> $output_file"

    # Read file content
    content=$(cat "$input_file")

    # Substitute all placeholders
    for key in "${!PROPS[@]}"; do
        local placeholder="{{${key}}}"
        local value="${PROPS[$key]}"
        content=$(echo "$content" | sed "s|${placeholder}|${value}|g")
    done

    # Write to output file
    echo "$content" > "$output_file"
}

# Function to instantiate template
instantiate_template() {
    local target_file="$1"

    if [[ ! -f "$PROJECT_ROOT/$target_file" ]]; then
        print_warning "Target file not found: $PROJECT_ROOT/$target_file"
        return
    fi

    print_info "Processing: $target_file"

    # Create a temporary file for the processed content
    local temp_file="$PROJECT_ROOT/$target_file.tmp"
    substitute_placeholders "$PROJECT_ROOT/$target_file" "$temp_file"

    # Replace original file with processed content
    mv "$temp_file" "$PROJECT_ROOT/$target_file"

    print_success "Updated: $target_file"
}

# Main function
main() {
    print_info "Vue 3 + Vite Template Instantiation"
    print_info "=================================="

    # Check if properties file exists
    if [[ ! -f "$PARAMS_FILE" ]]; then
        print_error "Properties file not found: $PARAMS_FILE"
        print_info "Please create the properties file with your project parameters."
        exit 1
    fi

    # Load properties
    load_properties "$PARAMS_FILE"

    # Instantiate templates
    print_info "Instantiating templates..."

    # Core files
    instantiate_template "package.json"
    instantiate_template "index.html"
    instantiate_template "vite.config.js"

    # Environment files
    instantiate_template ".env"
    instantiate_template ".env.example"

    # Docker files
    instantiate_template "docker-compose.yml"

    # Vue components
    instantiate_template "src/components/layout/AppLayout.vue"
    instantiate_template "src/views/HomePage.vue"

    print_success "Template instantiation complete!"
    print_info ""
    print_info "Next steps:"
    print_info "1. Review the generated files"
    print_info "2. Run 'npm install' to install dependencies"
    print_info "3. Run 'npm run dev' to start the development server"
    print_info "4. Customize the application as needed"
}

# Run main function
main "$@"
