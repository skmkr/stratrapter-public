# stratorapter/schema_postprocess.py

def remove_root_wrapper(result: dict, **kwargs) -> dict:
    """
    components.schemas の中で __root__ を検出したら
    additionalProperties をルートに昇格し、properties／required を削除する
    """
    comps = result.get("components", {}).get("schemas", {})
    for name, comp in comps.items():
        props = comp.get("properties", {})
        if "__root__" in props:
            root = props.pop("__root__")
            comp.pop("required", None)
            comp["type"] = "object"
            comp["additionalProperties"] = root.get("additionalProperties", {})
            if "description" in root:
                comp["description"] = root["description"]
    return result
