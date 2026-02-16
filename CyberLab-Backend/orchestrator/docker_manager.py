import subprocess


# -------------------------------------------------
# Container başlat
# -------------------------------------------------
def start_container(lab_id: str, image: str, internal_port: int):
    container_name = f"lab_{lab_id}"

    # Docker'a portu otomatik ataması için -P ekledik
    cmd = [
        "docker", "run", "-d",
        "--name", container_name,
        "-P",   # <<< otomatik publish
        image
    ]

    subprocess.run(cmd, check=True)

    # Docker'ın container'a verdiği portu öğren
    port_cmd = ["docker", "port", container_name, str(internal_port)]
    output = subprocess.check_output(port_cmd).decode().strip()

    # Örnek output: "0.0.0.0:32770"
    external_port = int(output.split(":")[-1])

    return container_name, external_port


# -------------------------------------------------
# Durdur + Sil
# -------------------------------------------------
def stop_container(container_name: str):
    subprocess.run(["docker", "rm", "-f", container_name], check=False)


# -------------------------------------------------
# Container var mı?
# -------------------------------------------------
def container_exists(container_name: str):
    cmd = ["docker", "ps", "-a", "--format", "{{.Names}}"]
    output = subprocess.check_output(cmd).decode().splitlines()
    return container_name in output
