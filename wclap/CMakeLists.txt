# One of André Michelle's WebCLAPs as a threaded WCLAP, CIRCUIT_FORGE_BUNDLE says which: glitchfest, simple-sine or xenon,
# the folders in wclaps/.
cmake_minimum_required(VERSION 3.25)
project(opendaw-commons-wclap VERSION 1.0.0 LANGUAGES C CXX ASM)

set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)
set(CMAKE_EXPORT_COMPILE_COMMANDS ON)
set(CIRCUIT_FORGE "${CMAKE_CURRENT_LIST_DIR}/../../circuit-forge" CACHE PATH "circuit-forge checkout")
set(CIRCUIT_FORGE_BUNDLE "glitchfest" CACHE STRING "Which plugin")
set(CIRCUIT_FORGE_EXCEPTIONS OFF CACHE BOOL "The plugins are built without exceptions, as the originals are")
include("${CIRCUIT_FORGE}/cmake/circuit-forge.cmake")

set(SRC "${CMAKE_CURRENT_LIST_DIR}/../wclaps/${CIRCUIT_FORGE_BUNDLE}/source")
set(BUNDLE "${CMAKE_BINARY_DIR}/${CIRCUIT_FORGE_BUNDLE}.wclap")
if(CIRCUIT_FORGE_BUNDLE STREQUAL "simple-sine")
    add_executable(plugin_module "${SRC}/sine.c")
else()
    add_executable(plugin_module "${SRC}/plugin/${CIRCUIT_FORGE_BUNDLE}.cpp")
endif()
target_include_directories(plugin_module PRIVATE "${CIRCUIT_FORGE_CLAP}")
if(CIRCUIT_FORGE_BUNDLE STREQUAL "simple-sine") # the only one without a page of its own
    circuit_forge_page(plugin_module BUNDLE "${BUNDLE}")
endif()
circuit_forge_module(plugin_module BUNDLE "${BUNDLE}")

if(EXISTS "${SRC}/page/index.html")
    # these two are MIT, the repository's own LICENSE is CC0
    add_custom_command(TARGET plugin_module POST_BUILD
        COMMAND ${CMAKE_COMMAND} -E copy "${SRC}/page/index.html" "${BUNDLE}/index.html"
        COMMAND ${CMAKE_COMMAND} -E copy "${CMAKE_CURRENT_LIST_DIR}/LICENSE-MIT.txt" "${BUNDLE}/LICENSE-MIT.txt" VERBATIM)
endif()
