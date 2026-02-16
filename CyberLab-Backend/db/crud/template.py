from db.models.template import Template


def get_template(db, name: str):
    return db.query(Template).filter(Template.name == name).first()


def get_all_templates(db):
    return db.query(Template).all()


def create_template(db, data):
    template = Template(**data.dict())
    db.add(template)
    db.commit()
    db.refresh(template)
    return template


def delete_template(db, name: str):
    template = get_template(db, name)
    if template:
        db.delete(template)
        db.commit()
        return True
    return False
	
