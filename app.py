from pathlib import Path

import streamlit as st
from streamlit.components.v1 import declare_component

st.set_page_config(page_title="Defesa de mestrado · Êmilly Marcirio", layout="wide")
st.html("""
<style>
  [data-testid="stMainBlockContainer"] { max-width: none; padding: 0; }
  [data-testid="stHeader"] { position: static; height: 2.5rem; }
  iframe[src*="defesa_slides"] { width: 100%; height: calc(100dvh - 3rem); border: 0; }
</style>
""")

apresentacao = declare_component(
    "defesa_slides",
    path=Path(__file__).resolve().parent / "static",
)
apresentacao(key="apresentacao")
